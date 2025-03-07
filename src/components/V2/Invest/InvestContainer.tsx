import { ScrollView, View, StyleSheet, TouchableOpacity } from "react-native";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";
import { Asset } from "../../../types/types";
import InputConf, { InputConfRef } from "./InputConf";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import { useRef, useState } from "react";
import { useThemeColor } from "../../../hooks/useThemeColor";


export default function InvestContainer({ assets, levelid, period, setIntroComplete }: { assets: Asset[], levelid: string, period: number, setIntroComplete: (value: boolean) => void }) {
    const buttonStyles = useDefaultStyles()
    const formRefs = useRef<{ [key: string]: InputConfRef | null }>({});
    const [remainingPercentage, setRemainingPercentage] = useState(100);
    const inputValues = useRef<{ [key: string]: number }>({});
    const Backgroundcolor = useThemeColor({ dark: " rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")

    const handleInputChange = (assetId: string, value: number) => {
        inputValues.current[assetId] = value;
        const totalUsed = Object.values(inputValues.current).reduce((sum, val) => sum + val, 0);
        setRemainingPercentage(100 - totalUsed); // Update only this part
    };

    const handleSubmitAll = () => {
        Object.values(formRefs.current).forEach((ref) => {
            ref?.handleSubmit(levelid, period); // Call each asset's handleSubmit
        });
        setIntroComplete(true)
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
                            key={index}
                            ref={(el: any) => (formRefs.current[item.assetId] = el)}
                            interestRate={item.interestRate as number}
                            assetId={item.assetId}
                            assetType={item.assetType}
                            availablePeriods={item.available_periods}
                            onChangeValue={(value: number, assetid: string) => handleInputChange(assetid, value)}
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
}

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
