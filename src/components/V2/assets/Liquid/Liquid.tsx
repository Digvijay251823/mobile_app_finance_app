import { useState } from "react";
import { useDefaultStyles } from "../../../../hooks/useDefaultStyles";
import { ThemedText } from "../../../ThemedText";
import NavCurrentValue from "./NavCurrentValue";
import { StyleSheet, View, TextInput, Modal, Pressable } from "react-native";
import { AssetType } from "../../../../store/actions/CompoundThunk";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../store/rootReducer";
import { setCurrentAccountValue } from "../../../../store/reducers/AccountSlice";
import { updateAsset } from "../../../../store/reducers/AssetSlice";
import { ThemedView } from "../../../ThemedView";
import { useThemeColor } from "../../../../hooks/useThemeColor";

const LiquidArbitrage = ({
    asset,
}: {
    asset: AssetType;
}) => {
    const defaultStyles = useDefaultStyles();
    const account = useSelector((state: RootState) => state.account.currentAccountValue);
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;
    const inputText = useThemeColor({ dark: "white", light: "black" }, "text");
    const dispatch = useDispatch();
    const [actionType, setActionType] = useState<"BUY" | "SELL" | null>(null);
    const [amount, setAmount] = useState<string>("");
    const [modalVisible, setModalVisible] = useState(false);

    const openModal = (type: "BUY" | "SELL") => {
        setActionType(type);
        setModalVisible(true);
    };
    const isInsufficientFunds = actionType === "BUY" && Number(amount) > Number(account);

    const handleConfirm = () => {
        if (!amount) return;
        if (isInsufficientFunds) {
            return;
        }
        if (actionType === "BUY") {
            dispatch(updateAsset({ assetId: asset.id, amountInvested: asset.amountInvested + Number(amount), balance: asset.balance + Number(amount) }));
            dispatch(setCurrentAccountValue(account - Number(amount)));
        } else if (actionType === "SELL") {
            dispatch(updateAsset({ assetId: asset.id, amountInvested: asset.amountInvested - Number(amount), balance: asset.balance - Number(amount) }));
            dispatch(setCurrentAccountValue(account + Number(amount)));
        }
        setAmount("");
        setModalVisible(false);
        setActionType(null);
    };
    return (
        <View>
            <View style={[styles.infoContainer, { borderBottomColor: borderColor }]}>
                <NavCurrentValue asset={asset} />
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>invested:</ThemedText>
                    <ThemedText style={styles.value}>₹ {asset?.amountInvested ? asset.amountInvested > 0 ? Number(asset.amountInvested).toFixed(0) : asset.amountInvested : 0}</ThemedText>
                </View>
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>balance:</ThemedText>
                    <ThemedText style={styles.value}>₹ {Number(asset.balance).toFixed(0)}</ThemedText>
                </View>
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>Net Profit:</ThemedText>
                    <ThemedText style={styles.value}>₹ {Number(asset.balance) > 0 ? Number(Number(asset.balance) - Number(asset.amountInvested)).toFixed(0) : 0}</ThemedText>
                </View>
                {asset.sequence !== 1 && <>
                    <View style={styles.buttonRow}>
                        <ThemedText onPress={() => openModal("BUY")} style={[styles.actionButton, defaultStyles.defaultBox]}>Buy</ThemedText>
                        <ThemedText onPress={() => openModal("SELL")} style={[styles.actionButton, defaultStyles.defaultBox]}>Sell</ThemedText>
                    </View>

                    <Modal
                        animationType="slide"
                        transparent
                        visible={modalVisible}
                        onRequestClose={() => setModalVisible(false)}
                    >
                        <ThemedView style={styles.modalBackground}>
                            <ThemedView style={styles.modalContainer}>
                                <ThemedText style={styles.modalTitle}>Enter amount to {actionType}</ThemedText>
                                {isInsufficientFunds && (
                                    <ThemedText style={styles.warningText}>
                                        ⚠️ Your account value is not enough to make this transaction.{"\n"}
                                        Please sell from another asset to proceed.
                                    </ThemedText>
                                )}
                                <TextInput
                                    value={amount}
                                    onChangeText={setAmount}
                                    placeholder="Amount"
                                    keyboardType="numeric"
                                    style={[styles.input, { color: inputText }, defaultStyles?.defaultBox]}
                                    placeholderTextColor={borderColor}
                                />
                                <View style={{ flexDirection: "column", alignItems: "center", gap: 5 }}>
                                    <Pressable onPress={handleConfirm} style={[{ width: 140, paddingVertical: 10 }, defaultStyles.defaultBox]} disabled={isInsufficientFunds}>
                                        <ThemedText style={[styles.confirmText, { textAlign: "center" }]}>Confirm {actionType}</ThemedText>
                                    </Pressable>
                                    <Pressable onPress={() => setModalVisible(false)} style={[{ width: 100 }]}>
                                        <ThemedText style={[styles.cancelText, { textAlign: "center" }]}>Cancel</ThemedText>
                                    </Pressable>
                                </View>
                            </ThemedView>
                        </ThemedView>
                    </Modal>
                </>}
            </View>
        </View >
    );
};

export default LiquidArbitrage;

const styles = StyleSheet.create({
    infoContainer: {
        marginHorizontal: 20,
        borderBottomWidth: 1,
        borderStyle: "dashed",
        marginBottom: 20,
        paddingBottom: 5,
    },
    infoItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 5,
    },
    label: {
        fontSize: 14,
        color: "rgb(107 114 128)",
    },
    value: {
        fontSize: 14,
        fontWeight: "bold",
    },
    assetTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5,
    },
    assetDescription: {
        fontSize: 12,
        color: "#666",
        marginBottom: 10,
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 10,
    },
    actionButton: {
        paddingVertical: 6,
        paddingHorizontal: 20,
        backgroundColor: "#007bff",
        borderRadius: 5,
        fontSize: 14,
    },
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContainer: {
        width: "80%",
        borderRadius: 10,
        padding: 20,
        alignItems: "center",
        elevation: 5,
        borderWidth: 0.5,
        borderColor: "gray"
    },
    modalTitle: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 10,
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
        padding: 10,
        marginVertical: 10,
    },
    confirmButton: {
        backgroundColor: "#28a745",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginBottom: 10,
    },
    confirmText: {
        color: "white",
        fontWeight: "bold",
    },
    cancelText: {
        color: "#555",
        marginTop: 5,
    },
    warningText: {
        color: "#d9534f",
        fontSize: 13,
        textAlign: "center",
        marginBottom: 8,
    },

});
