import GameHeader from "../../components/GameHeader";
import { ThemedView } from "../../components/ThemedView";
import GameView from "./GameView";
import EmergencySituationAnimation from "../../assets/Animations/PatientOnBed.json"
import DetailsMoneySpend from "./MoneySpend/MoneySpendDetailsModal";
import { useDispatch, useSelector } from "react-redux";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import { ThemedText } from "../../components/ThemedText";
import { RootState } from "../../store"
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import { SuccessScreenNavigationProp } from "../../navigation/types";
import StockCardModal, { InfoCard } from "../../components/Popup";
import InputElement from "../../components/InputElement";
import { Text } from "react-native-svg";
import { Transaction } from "../../types/types";
import { calculatePercentage } from "../../utils/PercentCalculator";
import { addAsset } from "../../store/AssetSlice";
import SpendingScreen from "./MoneySpend/SpendDetails";
import { setCurrentAccountValue } from "../../store/AccountSlice";
import { showToast } from "../../store/ToastSlicer";
import LottieView from "lottie-react-native";
export default function Play() {
    const navigate = useNavigation<SuccessScreenNavigationProp>()
    const period = useSelector((state: RootState) => state?.progress?.current_month)
    const animation = useRef<LottieView>(null);
    const [overLayScreensIndex, setOverLauScreenIndex] = useState(0)
    const [closeAccidental, setClosedAccidental] = useState(false)
    const dispatch = useDispatch()
    const assets = useSelector((state: RootState) => state?.assets?.assets)
    console.log(assets)
    useEffect(() => {
        if (period >= 12) {
            navigate.navigate("success", {
                timeTaken: 120,         // Example value
                correctAnswers: 5,      // Example value
                xpEarned: 50,           // Example value
            });
        }
    }, [period])

    useEffect(() => {
        if (overLayScreensIndex > 1) {
            dispatch(setCurrentAccountValue(30000))
            dispatch(showToast({ message: "you have been credited your Salary", type: "success" }))
        }
    }, [overLayScreensIndex])

    useEffect(() => {
        if (overLayScreensIndex === 3 && assets.length === 0) {
            const timer = setTimeout(() => {
                const percentageAmount = calculatePercentage(30000, Number(0.29));
                const newTransaction: Transaction = {
                    assetId: "1",
                    transactionId: "1",
                    amount: percentageAmount,
                    profit: 0,
                    entry: 0,
                    exit: 0,
                    rate: 0.29,
                    currentAmount: percentageAmount,
                    currentPeriod: 1,
                    date: String("1"),
                    type: "deposit",
                };
                dispatch(
                    addAsset({
                        levelId: "1",
                        assetId: "1",
                        assetType: "SAVING",
                        amountInvested: percentageAmount,
                        currentPeriod: 1,
                        status: "Active",
                        transactionHistory: [newTransaction],
                        balance: percentageAmount,
                        totalInterestEarned: 0,
                        compoundedValue: 0,
                        period: 12,
                        advantage: "",
                        disadvantage: ""
                    })
                )
            }, 120000);

            return () => clearTimeout(timer);
        }
    }, [overLayScreensIndex, assets.length]);
    return (
        <ThemedView style={{ flex: 1 }}>
            <GameHeader level={1} />
            <ScrollView>
                <View style={{ flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 10, alignItems: "center" }}>
                    <ThemedText style={{ fontSize: 17, textAlign: "center", marginTop: 10, fontWeight: "500" }}>Available Assets</ThemedText>
                    <DetailsMoneySpend />
                </View>
                <GameView />
            </ScrollView>
            <StockCardModal currentIndex={overLayScreensIndex} handleNext={() => setOverLauScreenIndex(overLayScreensIndex + 1)} handlePrev={() => setOverLauScreenIndex(overLayScreensIndex - 1)} totalScreens={7} >
                {overLayScreensIndex === 0 ?
                    <SpendingScreen /> : overLayScreensIndex === 1 ?
                        <ThemedView style={styles.container}>
                            <ThemedText style={styles.title}>Emergency Corpus</ThemedText>
                            <LottieView
                                loop
                                autoPlay
                                ref={animation}
                                style={{
                                    width: 350,
                                    height: 400,
                                }}
                                source={EmergencySituationAnimation}
                            />
                            <ThemedText style={{ textAlign: "center", fontWeight: "bold" }}>is the first important step in building your portfolio.</ThemedText>
                        </ThemedView> : overLayScreensIndex === 2 ? (
                            <ThemedView style={styles.container}>
                                <ThemedText style={styles.title}>Assets</ThemedText>
                                <InfoCard title="Saving Account" risk={1} reward={2} liquidity={3} advantages={[]} disadvantages={[]} />

                            </ThemedView>
                        ) : overLayScreensIndex === 3 ? (
                            <ThemedView style={styles.container}>
                                <ThemedText style={styles.title}>Assets</ThemedText>
                                <InfoCard title="Fixed Deposit" risk={1} reward={2} liquidity={3} advantages={[]} disadvantages={[]} />

                            </ThemedView>
                        ) : overLayScreensIndex === 4 ? (
                            <ThemedView style={styles.container}>
                                <ThemedText style={styles.title}>Assets</ThemedText>
                                <InfoCard title="Arbitrage Fund" risk={1} reward={2} liquidity={3} advantages={[]} disadvantages={[]} />

                            </ThemedView>
                        ) : overLayScreensIndex === 5 ? (
                            <ThemedView style={styles.container}>
                                <ThemedText style={styles.title}>Assets</ThemedText>
                                <InfoCard title="Liquid Fund" risk={1} reward={2} liquidity={3} advantages={[]} disadvantages={[]} />

                            </ThemedView>
                        ) : (
                            <ThemedView style={styles.container}>
                                <ThemedText style={styles.title}>Invest</ThemedText>
                                <ThemedText style={{ textAlign: "center", fontWeight: "bold" }}>You'll Have 2 Mins to invest your amount In absence of any action amount will be kept in your saving account</ThemedText>
                                <View style={{ flex: 1, width: 250 }}>
                                    <View>
                                        <ThemedText style={{ fontWeight: "bold" }}>Saving</ThemedText>
                                        <InputElement assetId="1" assetType={"Saving"} interestRate={0.29} />
                                    </View>
                                    <View>
                                        <ThemedText style={{ fontWeight: "bold" }}>Fixed Deposite</ThemedText>
                                        <InputElement assetId="FD-1" assetType={"FD"} interestRate={0.29} />
                                    </View>
                                    <View>
                                        <ThemedText style={{ fontWeight: "bold" }}>Arbitrage</ThemedText>
                                        <InputElement assetId="3" assetType={"Arbitrage"} interestRate={0.29} />
                                    </View>
                                    <View>
                                        <ThemedText style={{ fontWeight: "bold" }}>Liquid</ThemedText>
                                        <InputElement assetId="4" assetType={"Liquid"} interestRate={0.29} />
                                    </View>
                                </View>
                            </ThemedView>
                        )}
            </StockCardModal>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#D32F2F",
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        textAlign: "center",
        color: "#333",
        marginTop: 10,
    },
    image: {
        width: 150,
        height: 150,
        marginVertical: 20,
    },
})