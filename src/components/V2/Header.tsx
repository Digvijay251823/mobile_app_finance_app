import { TouchableOpacity, View } from "react-native";
import Entypo from "react-native-vector-icons/Entypo"
import { ThemedText } from "../ThemedText";
import ProgressBar from "../../components/ProgressBar";
import { useThemeColor } from "../../hooks/useThemeColor";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { RootState } from "../../store/rootReducer";
import { useSelector } from "react-redux";

const GameHeader = ({ level_period, handlePauserOrClose, setNextMonth }: { level_period: number, handlePauserOrClose: () => void, setNextMonth: () => void }) => {
    const Backgroundcolor = useThemeColor({ dark: " rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const defaultColor = useDefaultStyles()
    const accountValue = useSelector((state: RootState) => state.account.currentAccountValue)
    return (
        <View>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <TouchableOpacity onPress={handlePauserOrClose}>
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
            <ProgressBar level_period={level_period} disabled={false} setnextMonth={() => setNextMonth()} />
        </View>
    )
}
export default GameHeader