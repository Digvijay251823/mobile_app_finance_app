import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import Card from './Card';
import { calculateEMA, getRandomContinuousMonths } from '../../utils/DataProducer';
import { data as datasets } from "../../data/LiquidAndArbitrage.json"
import { Asset, Transaction } from '../../types/types';
import { RootState } from '../../store';
import { useDispatch, useSelector } from 'react-redux';
import { addAsset, addTransaction, updateAsset, updateAsset as updateAssetSlice, updateTransaction } from "../../store/reducers/AssetSlice";
import { ThemedText } from '../ThemedText';
import { useDefaultStyles } from '../../hooks/useDefaultStyles';
import { InterestCalculator } from '../../utils/InterestCalculator';
import { useThemeColor } from '../../hooks/useThemeColor';
import { calculatePercentage } from '../../utils/PercentCalculator';
import useMonthlyData from '../../hooks/useMonthlyData';
import { setCurrentAccountValue } from '../../store/reducers/AccountSlice';
import { showToast } from '../../store/reducers/ToastSlicer';
import { createSelector } from '@reduxjs/toolkit';
import { RatingBar } from '../Popup';

const screenWidth = Dimensions.get('window').width;

type Props = {
    id: string;
    investmentType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID",
    interestRate: number,
    icon: any,
    available_periods: number,
    periods: number[],
    title: string,
    buttons: { label: string, actionType: "BUY" | "SELL", action?: () => void }[]
}

const selectAssetDetails = createSelector(
    (state: RootState) => state.assets?.assets,
    (_, investmentType) => investmentType,
    (assets, investmentType) => assets?.find((item: Asset) => item.assetType === investmentType)
);
const LiquidCard = ({ props }: { props: Props }) => {
    const defaultColor = useDefaultStyles()
    const [datasettowork, setDatasettoWork] = useState<number[]>([])
    const [datatoShow, setDatatoShow] = useState<number[]>([])
    const textInputColor = useThemeColor({ dark: "white", light: "black" }, "text")
    const [amountInvested, setamountInvested] = useState("")
    // const [assetDetails, setAssetDetails] = useState<Asset>()
    const data = useMonthlyData({ data: datasets, assetType: props?.investmentType, duration: props?.available_periods })
    const headerBackground = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background");
    const dispatch = useDispatch()
    const assetDetails = useSelector((state: RootState) => selectAssetDetails(state, props?.investmentType))
    const month = useSelector((state: RootState) => state?.progress?.current_month)
    const accountBalance = useSelector((state: RootState) => state.account?.currentAccountValue)
    const [nav, setNav] = useState<number>(0)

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
            setDatasettoWork((prev) => {
                const newData = [...prev, data[index]];
                setNav(data[index])
                if (newData.length > 7) newData.shift(); // Remove the first element if length > 7
                const movingAverage = calculateEMA(newData)
                setDatatoShow(movingAverage)
                return newData;
            });

            index++;
            if (index >= data.length) {
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval); // Cleanup on unmount
    }, [data]);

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
    async function onSubmit() {
        const percentageAmount = calculatePercentage(30000, Number(amountInvested));
        if (!accountBalance || accountBalance < percentageAmount) {
            dispatch(showToast({ message: "Insufficient balance!", type: "error" }));
            return;
        }
        const newTransaction: Transaction = {
            assetId: props?.id,
            transactionId: String((assetDetails?.transactionHistory?.length ?? 0) + 1), // Fixed calculation
            amount: percentageAmount,
            profit: 0,
            entry: nav,
            exit: 0,
            rate: props?.interestRate,
            currentAmount: percentageAmount,
            currentPeriod: month,
            date: String(month),
            type: "deposit",
        };
        if (assetDetails?.assetId) {
            const existingTransactionIndex = assetDetails.transactionHistory.find(
                (t: any) => t.currentPeriod === month
            );
            if (existingTransactionIndex) {
                const updatedTransaction: Transaction = { ...existingTransactionIndex, currentAmount: existingTransactionIndex?.currentAmount + percentageAmount }
                dispatch(updateTransaction({ assetId: updatedTransaction.assetId, transaction: updatedTransaction }))
                dispatch(updateAsset({ assetId: assetDetails?.assetId, amountInvested: assetDetails?.amountInvested + percentageAmount, balance: assetDetails?.balance + percentageAmount }))
            } else {
                dispatch(addTransaction({ assetId: assetDetails?.assetId, transaction: newTransaction }))
                dispatch(updateAsset({ assetId: assetDetails?.assetId, amountInvested: assetDetails?.amountInvested + percentageAmount, balance: assetDetails?.balance + percentageAmount }))
            }
            dispatch(showToast({ message: "invested amount", type: "success" }))
            const updatedBalance = accountBalance - percentageAmount
            dispatch(showToast({ message: "invested amount", type: "success" }))
            dispatch(setCurrentAccountValue(updatedBalance))
        } else {
            dispatch(
                addAsset({
                    id: props?.id,
                    levelId: "1",
                    assetId: props?.id,
                    assetType: props?.investmentType,
                    amountInvested: percentageAmount,
                    currentPeriod: month,
                    period: month,
                    status: "Active",
                    transactionHistory: [newTransaction],
                    balance: percentageAmount, // Initial balance is set to the first deposit
                    totalInterestEarned: 0,
                    compoundedValue: 0,
                })
            );
            const updatedBalance = accountBalance - percentageAmount
            dispatch(showToast({ message: "invested amount", type: "success" }))
            dispatch(setCurrentAccountValue(updatedBalance))
        }
    }


    return (
        <Card props={props} profit={Number(assetDetails?.profit)} balance={Number(assetDetails?.balance)}>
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
            <View style={{ position: "relative" }}>
                <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10, gap: 10, paddingHorizontal: 10 }}>
                    <View
                        style={[defaultColor?.defaultBox, { flex: 1, height: 50, flexDirection: "row", alignItems: "center", }]}
                    >
                        <TextInput
                            style={{ flex: 1, color: textInputColor }}
                            placeholder="percentage of income Ex:20%"
                            value={amountInvested.toString()}
                            onChangeText={(text: string) => setamountInvested(text)}
                            placeholderTextColor={defaultColor?.borderGrayDefaultField?.borderBottomColor}
                            keyboardType="numeric" // Ensures numeric input only
                        />
                        <ThemedText style={{ flexDirection: "row", justifyContent: "center", backgroundColor: defaultColor?.borderGrayDefaultField?.borderBottomColor, height: "100%", borderEndEndRadius: 10, borderTopRightRadius: 10, paddingHorizontal: 10, fontFamily: "FredokaSemiBold" }}>%</ThemedText>
                    </View>
                    <TouchableOpacity onPress={() => onSubmit()} style={[defaultColor?.defaultBox, { height: 50, width: 80, justifyContent: "center" }]}>
                        <ThemedText style={{ fontSize: 20, fontFamily: "FredokaSemiBold", textAlign: "center" }}>Invest</ThemedText>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={[{ marginTop: 10, backgroundColor: "white", paddingHorizontal: 20, marginHorizontal: 20 }, styles.cardInfo]}>
                <View>
                    <RatingBar label="Risk" value={5} activeColor="#FF4500" />
                    <RatingBar label="Reward" value={6} activeColor="#FF8C00" />
                    <RatingBar label="Liquidity" value={6} activeColor="#FFD700" />
                </View>
                <ThemedText style={{ fontFamily: "FredokaSemiBold", color: "gray" }}>Earn from price differences! Low risk, stable returns, great for smart investors.</ThemedText>
            </View>
        </Card>
    );
};

export default LiquidCard;

const styles = StyleSheet.create({
    cardInfo: {
        borderRadius: 20,
        fontWeight: "600",
        fontFamily: "FredokaSemiBold"
    },
    headerBackground: {

    }
})