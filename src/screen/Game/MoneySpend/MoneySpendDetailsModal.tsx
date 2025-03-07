// import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View } from "react-native";
import { useState } from "react";
import SpendingScreen from "./SpendDetails";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import { ThemedText } from "../../../components/ThemedText";
import CustomModal from "../../../components/Modal";


export default function DetailsMoneySpend() {
    const [visible, setVisible] = useState(false)
    const defaultStyles = useDefaultStyles()
    return (
        <View>
            <TouchableOpacity onPress={() => setVisible(true)} style={{ flexDirection: "row", gap: 10, borderWidth: 1, borderColor: defaultStyles.borderGrayDefaultField?.borderBottomColor, padding: 5, borderRadius: 10, alignItems: "center" }}>
                <ThemedText style={{ fontFamily: "FredokaSemiBold" }}>₹ Spent Details</ThemedText>
            </TouchableOpacity>
            <CustomModal visible={visible} onClose={() => setVisible(false)}>
                <SpendingScreen />
            </CustomModal>
        </View>
    )
}