import { ScrollView, View, StyleSheet, TouchableOpacity, Vibration } from "react-native";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";
import { Asset } from "../../../types/types";
import InputConf from "./InputConf";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import React, { useRef, useState } from "react";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { useDispatch } from "react-redux";
import { showToast } from "../../../store/reducers/ToastSlicer";
import { setCurrentAccountValue } from "../../../store/reducers/AccountSlice";

const InvestContainer = React.memo(({ assets, levelid, period, setIntroComplete, handleSubmit }: { assets: Asset[], levelid: string, period: number, setIntroComplete: (value: boolean) => void, handleSubmit: (assets: Asset[]) => void }) => {
    const buttonStyles = useDefaultStyles()
    const assetsRef = useRef<{ assets: Asset[] }>({ assets: [] });
    const [remainingPercentage, setRemainingPercentage] = useState(100);
    const inputValues = useRef<{ [key: string]: number }>({});
    const dispatch = useDispatch()
    const Backgroundcolor = useThemeColor({ dark: " rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")

    const handleInputChange = (assetId: string, value: number, asset: Asset) => {
        console.log(assetId)
        inputValues.current[assetId] = value;
        const totalUsed = Object.values(inputValues.current).reduce((sum, val) => sum + val, 0);
        if ((100 - totalUsed) < 0) return;
        setRemainingPercentage(100 - totalUsed);

        const existingIndex = assetsRef.current.assets.findIndex(a => a.assetId === asset.assetId);

        if (existingIndex !== -1) {
            assetsRef.current.assets[existingIndex] = {
                ...assetsRef.current.assets[existingIndex],
                ...asset,
            };
        } else {
            assetsRef.current.assets.push(asset);
        }
    };
    const handleSubmitAll = async () => {
        handleSubmit(assetsRef?.current?.assets)
        dispatch(showToast({ message: "You have invested the amount Lets see portfolio!!!", type: "success" }))
        Vibration.vibrate(300)
        const totalUsed = Object.values(inputValues.current).reduce((sum, val) => sum + val, 0);
        if (totalUsed >= 100) {
            dispatch(setCurrentAccountValue(0))
        }
    };
    return (
        <ScrollView style={[styles.scrollContainer, { position: "relative" }]} contentContainerStyle={styles.contentContainer} stickyHeaderIndices={[0]}>
            <View style={{ position: "absolute", top: 0, zIndex: 200, backgroundColor: Backgroundcolor, padding: 2, borderRadius: 40, paddingHorizontal: 10 }}>
                <ThemedText style={{ textAlign: "center", fontWeight: "bold" }}>{remainingPercentage}% salary Remaining</ThemedText>
            </View>
            <ThemedView style={[styles.innerContainer, { paddingTop: 30 }]}>
                <ThemedText style={styles.title}>Invest Container</ThemedText>
                <ThemedText style={styles.description}>
                    You'll have 2 minutes to invest your amount. In absence of any action, the amount will be kept in your savings account.
                </ThemedText>
                <View style={styles.inputList}>
                    {assets?.map((item, index) => (
                        <InputConf
                            id={item?.id}
                            key={index}
                            interestRate={item.interestRate as number}
                            assetId={item.id}
                            assetType={item.assetType}
                            period={period}
                            availablePeriods={item.available_periods}
                            onChangeValue={(value: number, assetid: string, asset: Asset) => handleInputChange(assetid, value, { ...asset, levelId: levelid })}
                            assetName={item.name as string}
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
        fontSize: 15,
        color: "gray",
        marginBottom: 20,
    },
    inputList: {
        width: "100%",
        gap: 20, // Ensures spacing between items
    },
});
