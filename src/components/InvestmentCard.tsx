import { AntDesign, FontAwesome6, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Keyboard, Platform, TouchableWithoutFeedback, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useThemeColor } from "../hooks/useThemeColor";
import { useDefaultStyles } from "../hooks/useDefaultStyles";
import { RootState } from "../store";
import { ThemedText } from "./ThemedText";
import CustomModal from "./Modal";

type Props = {
    investmentType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAJ",
    interestRate: number,
    icon: keyof typeof MaterialCommunityIcons.glyphMap,
    title: string,
    buttons: { label: string, actionType: "BUY" | "SELL", action?: () => void }[]

}

function getEntryAndExitDatesWithIndexes(dates: any) {
    // Convert date strings to Date objects for proper sorting
    let parsedDates = dates.map((date: any, index: any) => ({
        original: date,
        dateObj: new Date(date.split("-").reverse().join("-")), // Convert DD-MMM-YYYY to YYYY-MM-DD
        index: index // Store original index
    }));

    // Sort dates to ensure they are in order
    parsedDates.sort((a: any, b: any) => a.dateObj - b.dateObj);

    let monthlyEntriesAndExits: any = {};

    parsedDates.forEach(({ original, dateObj, index }: { original: Date, dateObj: Date, index: number }) => {
        let yearMonth = dateObj.getFullYear() + "-" + (dateObj.getMonth() + 1); // Format as YYYY-MM

        if (!monthlyEntriesAndExits[yearMonth]) {
            monthlyEntriesAndExits[yearMonth] = { entry: original, entryIndex: index, exit: original, exitIndex: index };
        } else {
            monthlyEntriesAndExits[yearMonth].exit = original; // Always update exit as the latest date in that month
            monthlyEntriesAndExits[yearMonth].exitIndex = index;
        }
    });

    return Object.values(monthlyEntriesAndExits);
}
export default function FixedDeposite({ props }: { props: Props }) {
    const [isExpanded, setIsExpanded] = useState(false)
    const [amountInvest, setAmountInvest] = useState("")
    const [inputType, setInputType] = useState<"PROFIT" | "BALANCE">("BALANCE")

    const iconColors = useThemeColor({ dark: "rgb(64 64 64)", light: "rgb(212 212 212)" }, "icon");
    const gameShadow = useThemeColor({ dark: "#b74015", light: "#fdce9b" }, "background");
    const header = useThemeColor({ dark: "", light: "" }, "text");
    const headerBackground = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background");
    const defaultStyles = useDefaultStyles();

    const dispatch = useDispatch()

    const dates = [
        { "entry": "31-Mar-2006", "entryIndex": 0, "exit": "31-Mar-2006", "exitIndex": 0, index: 1 },
        { "entry": "02-Apr-2006", "entryIndex": 1, "exit": "28-Apr-2006", "exitIndex": 25, index: 2 },
        { "entry": "01-May-2006", "entryIndex": 26, "exit": "31-May-2006", "exitIndex": 50, index: 3 },
        { "entry": "01-Jun-2006", "entryIndex": 51, "exit": "30-Jun-2006", "exitIndex": 75, index: 4 },
        { "entry": "02-Jul-2006", "entryIndex": 76, "exit": "31-Jul-2006", "exitIndex": 101, index: 5 },
        { "entry": "01-Aug-2006", "entryIndex": 102, "exit": "31-Aug-2006", "exitIndex": 126, index: 6 },
        { "entry": "03-Sep-2006", "entryIndex": 127, "exit": "29-Sep-2006", "exitIndex": 15, index: 7 }
    ]

    // function onsubmit() {
    //     const newAsset: Asset = {
    //         assetId: String((assetsLength) + 1),
    //         assetType: "FD",
    //         interestRate: props.interestRate,
    //         profit: 0,
    //         balance: percentage(Number(user?.account?.totalValue), Number(amountInvest)),
    //         status: "Active",
    //         transactionHistory: [{ date: dates[assetsLength].entry, amount: percentage(Number(user?.account?.totalValue), Number(amountInvest)), type: "deposit", method: "Cash", transactionId: Math.random().toString() }],
    //         startDate: dates[assetsLength].entry,
    //         maturityDate: dates[assetsLength].exit,
    //         amountInvested: percentage(Number(user?.account?.totalValue), Number(amountInvest))
    //     };
    //     dispatch(addAsset(newAsset))
    //     dispatch(setUser({ ...user, account: { ...user?.account, totalValue: Number(user?.account?.totalValue) - percentage(Number(user?.account?.totalValue), Number(amountInvest)), investments: user?.account?.investments + 1, liquidCash: Number(user?.account?.totalValue) - percentage(Number(user?.account?.totalValue), Number(amountInvest)) }, assets: [...assets, newAsset] }))
    // }

    return (
        <View style={{ width: 150 }}>
            <View style={[defaultStyles.defaultBox, { height: 285 }]} >
                <View style={[styles.cardHeader, { backgroundColor: headerBackground }]}>
                    <View style={[styles.shadingEffect, { backgroundColor: gameShadow }]} />
                    <Text style={[styles.cardTitle, { color: header }]}>{props.title}</Text>
                </View>
                <View style={[styles.iconContainer, { paddingTop: 10 }]}>
                    <FontAwesome6 name="sun-plant-wilt" size={74} color={iconColors} />
                </View>
                <View style={[styles.divider, { borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, flexDirection: "column" }]}>
                    <Pressable style={styles.profitLabel}>
                        <ThemedText style={[styles.profitText, { textAlign: "center", width: "100%" }]}>{"PROFIT"}</ThemedText>
                    </Pressable>
                    {/* <ThemedText style={{ fontFamily: "FredokaSemiBold", textAlign: "center" }}>₹ {Number(FDAsset?.interestRate) > 0 ? inputType === "PROFIT" ? Number(Number(FDAsset?.interestRate) - Number(FDAsset?.amountInvested)).toFixed(2) : Number(Number(FDAsset?.amountInvested) + Number(FDAsset?.profit)).toFixed(2) : 0}</ThemedText> */}
                </View>
                <TouchableOpacity onPress={() => setIsExpanded(true)} style={[defaultStyles.defaultBox, { marginHorizontal: 20, padding: 5 }]}><ThemedText style={{ textAlign: "center" }}>Expand</ThemedText></TouchableOpacity>
            </View>
            <CustomModal visible={isExpanded} onClose={() => setIsExpanded(false)}>
                <View style={[styles.cardHeader, { backgroundColor: headerBackground }]}>
                    <View style={[styles.shadingEffect, { backgroundColor: gameShadow }]} />
                    <Text style={[styles.cardTitle, { color: header }]}>{props.title}</Text>
                </View>
                <View style={{ alignItems: "center", paddingTop: 40 }}>
                    <View style={{ position: "relative" }}>
                        <FontAwesome6 name="sun-plant-wilt" size={104} color={iconColors} />
                        <View style={{ flexDirection: "row", position: "absolute", top: 0, left: 0, right: 0, alignItems: "center", justifyContent: "center", height: 100, gap: 10 }}>

                        </View>
                    </View>
                    <View style={[styles.divider, { borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, flexDirection: "row", justifyContent: "space-between", width: "100%", paddingHorizontal: 20 }]}>
                        <Pressable style={styles.profitLabel} onPress={() => setInputType(inputType === "PROFIT" ? "BALANCE" : "PROFIT")}>
                            <View style={styles.arrowContainer}>
                                <AntDesign name="caretup" size={15} color={defaultStyles?.borderGrayDefaultField?.borderBottomColor} />
                                <AntDesign name="caretdown" size={15} color={defaultStyles?.borderGrayDefaultField?.borderBottomColor} />
                            </View>
                            <ThemedText style={styles.profitText}>{inputType === "PROFIT" ? "PROFIT" : "BALANCE"}</ThemedText>
                        </Pressable>
                    </View>
                </View>
                <View style={{ borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor }}>
                    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
                        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10, gap: 10, paddingHorizontal: 10 }}>
                                <View
                                    style={[defaultStyles?.defaultBox, { flex: 1, height: 50, flexDirection: "row", alignItems: "center", }]}
                                >
                                    <TextInput
                                        style={{ flex: 1, color: defaultStyles?.borderGrayDefaultField?.borderBottomColor }}
                                        placeholder="percentage of income Ex:20%"
                                        value={amountInvest}
                                        onChangeText={(text: string) => setAmountInvest(text)}
                                        placeholderTextColor={defaultStyles?.borderGrayDefaultField?.borderBottomColor}
                                    />
                                    <ThemedText style={{ flexDirection: "row", justifyContent: "center", backgroundColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, height: "100%", borderEndEndRadius: 10, borderTopRightRadius: 10, paddingHorizontal: 10, fontFamily: "FredokaSemiBold" }}>%</ThemedText>
                                </View>
                                <TouchableOpacity style={[defaultStyles?.defaultBox, { height: 50, width: 80, justifyContent: "center" }]}>
                                    <ThemedText style={{ fontSize: 20, fontFamily: "FredokaSemiBold", textAlign: "center" }}>Buy</ThemedText>
                                </TouchableOpacity>
                            </View>
                        </TouchableWithoutFeedback>
                    </KeyboardAvoidingView>
                </View>
                <View style={[{ marginTop: 100, backgroundColor: headerBackground, paddingHorizontal: 20, marginHorizontal: 20 }, styles.cardInfo]}>
                    <ThemedText style={{ fontFamily: "FredokaSemiBold" }}>Lock your money for a fixed time and earn more interest! Less flexible, but better returns.</ThemedText>
                </View>
            </CustomModal>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        margin: 10,
    },
    card: {
        borderRadius: 10,
        marginVertical: 10,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 5,
    },
    cardHeader: {
        flexDirection: "row",
        padding: 10,
        gap: 10,
        borderTopLeftRadius: 10,
        borderTopEndRadius: 10,
    },
    shadingEffect: {
        position: "absolute",
        top: "25%",
        height: "25%",
        width: "98%",
        left: "3.5%",
        borderRadius: 10,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: 600
    },
    iconContainer: {
        alignItems: "center",
        justifyContent: "center",
    },
    divider: {
        marginHorizontal: 20,
        borderBottomWidth: 1,
        borderStyle: "dashed",
        marginBottom: 20,
        paddingBottom: 5,
    },
    profitLabel: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    arrowContainer: {
        alignItems: "center",
    },
    profitText: {
        fontFamily: "FredokaSemiBold",
    },
    buttonContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        marginBottom: 10,
    },
    actionButton: {
        borderRadius: 5,
        padding: 10,
        width: 100,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 5,
        borderTopWidth: 1,
    },
    buttonText: {
        textAlign: "center",
    },
    cardDetails: {
        marginTop: 10,
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 10,
    },
    cardDetailsText: {
        fontSize: 14,
        color: '#555',
    },
    closeButton: {
        padding: 5,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        width: "100%",
    },
    input: {
        flex: 1,
        borderBottomWidth: 1,
        paddingHorizontal: 10,
        fontSize: 16,
    },
    cardInfo: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 20,
        padding: 15,
        marginBottom: 15,
        elevation: 10,
        fontWeight: "600",
        fontFamily: "FredokaSemiBold"
    }
});

