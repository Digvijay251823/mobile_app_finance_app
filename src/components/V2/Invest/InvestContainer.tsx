import { ScrollView, View, StyleSheet, TouchableOpacity, Vibration } from "react-native";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";
import InputConf from "./InputConf";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import React, { useRef, useState } from "react";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { useDispatch } from "react-redux";
import { showToast } from "../../../store/reducers/ToastSlicer";
import { setCurrentAccountValue } from "../../../store/reducers/AccountSlice";
import { AssetType } from "../../../store/actions/CompoundThunk";

const InvestContainer = React.memo(({ assets, levelid, period, handleSubmit, levelSequence }: { assets: AssetType[], levelid: string, period: number, levelSequence: number, setIntroComplete: (value: boolean) => void, handleSubmit: (assets: AssetType[], assetsPercentage?: Record<string, string>) => void }) => {
    const buttonStyles = useDefaultStyles()
    const assetsRef = useRef<{ assets: AssetType[] }>({ assets: [] });
    const InvestedPercent = useRef<Record<string, string>>({});
    const [remainingPercentage, setRemainingPercentage] = useState(100);
    const inputValues = useRef<{ [key: string]: number }>({});
    const dispatch = useDispatch()
    const Backgroundcolor = useThemeColor({ dark: " rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const updateInvestedPercent = (assetId: string, value: string) => {
        InvestedPercent.current[assetId] = value;
    };
    const handleInputChange = (assetId: string, value: number, asset: AssetType) => {
        updateInvestedPercent(asset?.assetId, String(value))
        inputValues.current[assetId] = value;
        const totalUsed = Object.values(inputValues.current).reduce((sum, val) => sum + val, 0);
        if ((100 - totalUsed) < 0) return;
        setRemainingPercentage(100 - totalUsed);
        updateInvestedPercent(asset?.assetId, String(value))
        const existingIndex = assetsRef.current.assets.findIndex(a => a.assetId === asset.assetId);
        if (existingIndex !== -1) {
            assetsRef.current.assets[existingIndex] = {
                ...assetsRef.current.assets[existingIndex],
                ...asset,
            }
        } else {
            assetsRef.current.assets.push(asset);
        }
    };

    const handleSubmitAll = () => {
        Vibration.vibrate(300)
        const totalUsed = Object.values(inputValues.current).reduce((sum, val) => sum + val, 0);
        if (totalUsed >= 100) {
            if (assetsRef?.current?.assets?.length > 0) {
                dispatch(setCurrentAccountValue(0))
                handleSubmit(assetsRef?.current?.assets, InvestedPercent?.current)
                dispatch(showToast({ message: "You have invested the amount Lets see portfolio!!!", type: "success" }))
            }
        } else {
            dispatch(showToast({ message: "You need to invest 100% available amount", type: "success" }))
        }
    };
    return (
        <ScrollView style={[styles.scrollContainer, { position: "relative" }]} contentContainerStyle={styles.contentContainer} stickyHeaderIndices={[0]}>
            <View style={{ position: "absolute", top: 0, zIndex: 200, backgroundColor: Backgroundcolor, padding: 2, borderRadius: 40, paddingHorizontal: 10 }}>
                <ThemedText style={{ textAlign: "center", fontWeight: "bold" }}>{remainingPercentage}% salary Remaining</ThemedText>
            </View>
            <ThemedView style={[styles.innerContainer, { paddingTop: 30 }]}>
                <ThemedText style={styles.title}>Invest Container</ThemedText>
                <View style={{ marginBottom: 20 }}>
                    <ThemedText style={styles.description}>
                        You'll have 2 minutes to invest your amount. In absence of any action, the amount will be kept in your savings account.
                    </ThemedText>
                    <ThemedText style={[styles.description, { color: "gray" }]}>
                        Your Previous Allocation is default.
                    </ThemedText>
                </View>
                <View style={styles.inputList}>
                    {assets?.map((item, index) => (
                        <InputConf
                            id={item?.id}
                            key={index}
                            interestRate={item.interestRate as number}
                            assetId={item.id}
                            assetType={item.assetType as "FD" | "SAVING" | "LIQUID" | "ARBITRAGE" | "STOCK" | "GOLD" | "GRAINS" | "FOOD"}
                            period={period}
                            availablePeriods={item.available_periods}
                            onChangeValue={(value: number, assetid: string, asset: AssetType) => handleInputChange(assetid, value, { ...asset, level: levelid, assetId: String(asset.assetId) })}
                            assetName={item.name as string}
                            totalPercentage={remainingPercentage}
                            sequence={levelSequence}
                        />
                    ))}
                </View>
            </ThemedView>
            <TouchableOpacity style={[buttonStyles.defaultBox, { width: "85%", paddingVertical: 10 }]} onPress={handleSubmitAll}>
                <ThemedText style={{ textAlign: "center", fontWeight: "bold" }}>Invest</ThemedText>
            </TouchableOpacity>
        </ScrollView>
    );
})

export default InvestContainer

const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1, // Ensures ScrollView takes full height
        paddingBottom: 30
    },
    contentContainer: {
        alignItems: "center", // Centers content horizontally
        paddingBottom: 50, // Ensures enough space for scrolling
        gap: 20
    },
    innerContainer: {
        width: "90%",
        alignItems: "center",
    },
    title: {
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 25,
    },
    description: {
        textAlign: "center",
        fontWeight: "bold",
        color: "rgb(251 146 60)",
        fontSize: 15,
    },
    inputList: {
        width: "100%",
        gap: 20, // Ensures spacing between items
    },
});
