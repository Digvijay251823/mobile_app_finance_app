import { TouchableOpacity, View } from "react-native";
import Entypo from "react-native-vector-icons/Entypo"
import { ThemedText } from "../ThemedText";
import ProgressBar from "../../components/ProgressBar";
import { useThemeColor } from "../../hooks/useThemeColor";
import { useNavigation } from "@react-navigation/native";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { RootState } from "../../store/rootReducer";
import { useSelector } from "react-redux";

export default function GameHeader() {
    const Backgroundcolor = useThemeColor({ dark: " rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const defaultColor = useDefaultStyles()
    const navigate = useNavigation()
    const accountValue = useSelector((state: RootState) => state.account.currentAccountValue)
    return (
        <View>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <TouchableOpacity onPress={() => navigate?.goBack()}>
                    <Entypo name="cross" size={44} color={defaultColor?.borderGrayDefaultField?.borderBottomColor} />
                </TouchableOpacity>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", flex: 1, paddingHorizontal: 10, backgroundColor: Backgroundcolor, paddingVertical: 5, borderRadius: 10 }}>
                    <ThemedText style={{ fontWeight: "bold", fontSize: 15 }}>
                        Pocket Cash
                    </ThemedText>
                    <ThemedText style={{ fontWeight: "bold", fontSize: 15, color: "#F58024" }}>
                        ₹ {accountValue}
                    </ThemedText>
                </View>
            </View>
            <ProgressBar disabled={false} />
        </View>
    )
}