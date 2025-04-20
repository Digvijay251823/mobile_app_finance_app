import { View } from "react-native";
import ProgressBar from "./ProgressBar";
import { ThemedView } from "./ThemedView";
import { ThemedText } from "./ThemedText";
import FontAwesome from "react-native-vector-icons/FontAwesome"
import { useDefaultStyles } from "../hooks/useDefaultStyles";
import { useSelector } from "react-redux";
import { RootState } from "../store/rootReducer";
import { useThemeColor } from "../hooks/useThemeColor";

export default function GameHeader({ level }: { level: number }) {
    const defaultColor = useDefaultStyles()
    const backgroundColor = useThemeColor({ dark: "rgb(67 20 7)", light: "rgb(254 215 170)" }, "background")
    const account = useSelector((state: RootState) => state.account)
    return (
        <ThemedView style={{ padding: 10, borderBottomColor: defaultColor?.borderGrayDefaultField?.borderBottomColor, borderBottomWidth: 2, backgroundColor: backgroundColor, paddingTop: 30 }}>
            {/* <ProgressBar disabled={false} /> */}
            <View style={{ flexDirection: "row", gap: 20 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
                    <View style={{ borderWidth: 1, height: 35, width: 35, alignItems: "center", justifyContent: "center", borderRadius: 40, borderColor: defaultColor?.block?.backgroundColor }}>
                        <ThemedText>
                            {level}
                        </ThemedText>
                    </View>
                    <ThemedText>Level</ThemedText>
                </View>
                <View style={{ justifyContent: "center", gap: 0.3, flex: 1 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                            <ThemedText style={{ fontWeight: "500", fontSize: 15 }}>Pocket Cash</ThemedText>
                        </View>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                            <FontAwesome name="rupee" size={24} color="orange" />
                            <ThemedText style={{ fontFamily: "FredokaSemiBold" }}>{account?.currentAccountValue}</ThemedText>
                        </View>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                            <ThemedText style={{ fontWeight: "500", fontSize: 15 }}>Total Income</ThemedText>
                        </View>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                            <FontAwesome name="rupee" size={24} color="orange" />
                            <ThemedText style={{ fontFamily: "FredokaSemiBold" }}>{account?.totalNetWorth}</ThemedText>
                        </View>
                    </View>
                </View>
            </View>
        </ThemedView>
    )
}