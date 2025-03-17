import { StyleSheet, View } from "react-native";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { RatingBar } from "../../Popup";
import { UserAssetInterface } from "../../../types/interfaces";

export default function AssetCardDetails({ assets }: { assets: UserAssetInterface }) {
    const background = useThemeColor({ dark: "rgb(41 37 36)", light: "white" }, "background")
    return (
        <ThemedView key={assets.id} style={{ height: "100%", width: "90%" }}>
            <ThemedText style={{ textAlign: "center", fontWeight: "bold", fontSize: 30 }}>
                Asset Details
            </ThemedText>
            <ThemedView style={{ alignItems: 'center', justifyContent: "center", flex: 1 }}>
                <View style={[{ backgroundColor: background, marginTop: 10, padding: 20, marginHorizontal: 20, gap: 20 }, styles?.cardInfo]}>
                    <ThemedText style={{ fontWeight: "bold", fontSize: 18, textAlign: "center" }}>{assets?.name}</ThemedText>
                    <View>
                        <RatingBar label="Risk" value={assets?.risk} activeColor="#FF4500" />
                        <RatingBar label="Reward" value={assets?.reward} activeColor="#FF8C00" />
                        <RatingBar label="Liquidity" value={assets?.liquidity} activeColor="#FFD700" />
                        <RatingBar label="Tax" value={assets?.taxation} activeColor="gray" />
                    </View>
                    <View>
                        <ThemedText style={{ fontSize: 18, fontWeight: "bold" }}>Advantages:</ThemedText>
                        <ThemedText style={{ color: "green" }}>• {assets?.advantages}</ThemedText>
                        <ThemedText style={{ fontSize: 18, fontWeight: "bold" }}>Disadvantages:</ThemedText>
                        <ThemedText style={{ color: "red" }}>• {assets?.disadvantages}</ThemedText>
                    </View>
                </View>
            </ThemedView>
        </ThemedView>)
}

const styles = StyleSheet.create({
    cardInfo: {
        borderRadius: 20,
        fontWeight: "600",
        fontFamily: "FredokaSemiBold"
    },
})