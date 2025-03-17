import { useEffect, useState } from "react"
import useMonthlyData from "../../../../hooks/useMonthlyData"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../../../../store"
import { data as datasets } from "../../../../data/LiquidAndArbitrage.json"
import { Dimensions } from "react-native"
import { createSelector } from "@reduxjs/toolkit"
import { Asset, Transaction } from "../../../../types/types"
import { InterestCalculator } from "../../../../utils/InterestCalculator"
import { updateAsset, updateTransaction } from "../../../../store/reducers/AssetSlice"
import { calculateEMA } from "../../../../utils/DataProducer"

const screenWidth = Dimensions.get("window").width;

const selectAssetDetails = createSelector(
    (state: RootState) => state.assets?.assets,
    (_, investmentType) => investmentType,
    (assets, investmentType) => assets?.find((item: Asset) => item.assetType === investmentType)
);

export default function useHookNav({ assetType, available_periods }: { assetType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID", available_periods: number }) {

    const data = useMonthlyData({ data: datasets, assetType: assetType, duration: available_periods })
    const [datatoShow, setDatatoShow] = useState<number[]>([])
    const [datasettowork, setDatasettoWork] = useState<number[]>([])
    const assetDetails = useSelector((state: RootState) => selectAssetDetails(state, assetType))
    const month = useSelector((state: RootState) => state?.progress?.current_month)

    const [nav, setNav] = useState<number>(0)
    const [prevNav, setPrevNav] = useState<number | null>(null) // Store previous NAV
    const [netIncrease, setNetIncrease] = useState<number>(0)
    const [netDecrease, setNetDecrease] = useState<number>(0)

    const dispatch = useDispatch()

    useEffect(() => {
        if (!assetDetails) return;

        let lastExitNav = nav; // Use the NAV from the last transaction
        let totalInterest = assetDetails?.amountInvested ?? 0;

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
            const profit = interest - assetDetails?.amountInvested;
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
            setDatasettoWork((prev) => {
                const newData = [...prev, data[index]];

                if (prevNav !== null) {
                    const diff = data[index] - prevNav;
                    if (diff > 0) {
                        setNetIncrease((prev) => prev + diff); // Accumulate positive differences
                    } else {
                        setNetDecrease((prev) => prev + Math.abs(diff)); // Accumulate negative differences
                    }
                }

                setPrevNav(data[index]); // Update previous NAV
                setNav(data[index]);

                if (newData.length > 7) newData.shift(); // Remove the first element if length > 7
                const movingAverage = calculateEMA(newData);
                setDatatoShow(movingAverage);

                return newData;
            });

            index++;
            if (index >= data.length) {
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval); // Cleanup on unmount
    }, [data]);

    return { nav, netIncrease, netDecrease }; // Return net increase and decrease
}
