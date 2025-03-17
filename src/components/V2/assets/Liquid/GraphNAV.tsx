import { Dimensions, View } from "react-native";
import { LineChart } from "react-native-chart-kit";
import useMonthlyData from '../../../../hooks/useMonthlyData';
import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../../../../store/rootReducer";
import { data as datasets } from "../../../../data/LiquidAndArbitrage.json"
import { Asset, Transaction } from "../../../../types/types";
import { useDefaultStyles } from "../../../../hooks/useDefaultStyles";
import { useEffect, useState } from "react";
import { calculateEMA } from "../../../../utils/DataProducer";
import { useDispatch, useSelector } from "react-redux";
import { InterestCalculator } from "../../../../utils/InterestCalculator";
import { updateAsset, updateTransaction } from "../../../../store/reducers/AssetSlice";

const screenWidth = Dimensions.get('window').width;
const selectAssetDetails = createSelector(
    (state: RootState) => state.assets?.assets,
    (_, investmentType) => investmentType,
    (assets, investmentType) => assets?.find((item: Asset) => item.assetType === investmentType)
);
export default function GraphNav({ assetType, available_periods }: { assetType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID", available_periods: number }) {
    const defaultColor = useDefaultStyles()
    const data = useMonthlyData({ data: datasets, assetType: assetType, duration: available_periods })
    const [datatoShow, setDatatoShow] = useState<number[]>([])
    const assetDetails = useSelector((state: RootState) => selectAssetDetails(state, assetType))
    const month = useSelector((state: RootState) => state?.progress?.current_month)

    const [nav, setNav] = useState<number>(0)
    const dispatch = useDispatch()
    const dataset = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        datasets: [
            {
                data: datatoShow?.length > 0 ? datatoShow : [0],
                color: () => `rgba(255, 165, 0, 1)`,
                strokeWidth: 2,
            },
        ],
    };

    useEffect(() => {
        if (!assetDetails) return;

        let lastExitNav = nav; // Use the NAV from the last transaction

        assetDetails.transactionHistory?.forEach((item: Transaction, index: number) => {
            const entryPrice = Number(item.entry) > 0 ? Number(item.entry) : lastExitNav;
            const exitPrice = item.exit && item.exit > 0 ? item.exit : nav;

            const interestCalculator = new InterestCalculator(
                item?.currentAmount,
                nav,
                "LIQUID",
                entryPrice,
                exitPrice
            );
            const interest = interestCalculator.getCompoundInterest();
            const earnedInterest = interest;
            const profit = interest - assetDetails?.amountInvested
            lastExitNav = exitPrice; // Update last exit NAV for next transaction

            dispatch(updateTransaction({
                assetId: assetDetails?.assetId,
                transaction: {
                    ...item,
                    entry: exitPrice, // Make sure entry is correct for next month
                    exit: nav,
                    currentAmount: earnedInterest
                }
            }));

            dispatch(updateAsset({
                assetId: assetDetails?.assetId,
                compoundedValue: earnedInterest,
                profit: profit,
                totalInterestEarned: (assetDetails?.totalInterestEarned ?? 0) + profit,
                balance: earnedInterest
            }));
        });

    }, [month]);

    useEffect(() => {
        if (!data) return;
        let index = 0;
        const interval = setInterval(() => {
            setDatatoShow((prev) => {
                const newData = [...prev, data[index]];
                setNav(data[index])
                if (newData.length > 7) newData.shift(); // Remove the first element if length > 7
                const movingAverage = calculateEMA(newData)
                // setDatatoShow(movingAverage)
                return movingAverage;
            });

            index++;
            if (index >= data.length) {
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval); // Cleanup on unmount
    }, [data]);

    return (
        <View style={{ flexDirection: "row" }}>
            <LineChart
                data={dataset}
                width={screenWidth - 80} // from react-native
                height={220}
                yAxisLabel="$"
                withDots={false} // **Remove data points**
                withInnerLines={false} // **Remove inner grid lines**
                withOuterLines={false} // **Remove outer grid lines**
                withVerticalLabels={false} // **Remove X-axis labels**
                withHorizontalLabels={false} // **Remove Y-axis labels**
                chartConfig={{
                    backgroundGradientFrom: defaultColor?.container?.backgroundColor,
                    backgroundGradientTo: defaultColor?.container?.backgroundColor,
                    decimalPlaces: 2, // optional, defaults to 2
                    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                    style: {
                        borderRadius: 16,
                        width: "100%"
                    },
                    propsForDots: {
                        r: '6',
                        strokeWidth: '2',
                        stroke: '#ffa726',
                    },
                }}
                bezier
            />
        </View>
    )
}