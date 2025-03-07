import { StyleSheet, View } from "react-native";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";
import { Asset } from "../../../types/types";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { RatingBar } from "../../Popup";

export default function AssetCardDetails({ assets }: { assets: Asset[] }) {
    const background = useThemeColor({ dark: "rgb(41 37 36)", light: "white" }, "background")
    return assets?.map((item: Asset) => (
        <ThemedView key={item.assetId} style={{ height: "100%", width: "90%" }}>
            <ThemedText style={{ textAlign: "center", fontWeight: "bold", fontSize: 30 }}>
                Asset Details
            </ThemedText>
            <View style={{ alignItems: 'center', justifyContent: "center", flex: 1 }}>
                <View style={[{ backgroundColor: background, marginTop: 10, paddingHorizontal: 20, marginHorizontal: 20, gap: 20 }, styles?.cardInfo]}>
                    <ThemedText style={{ fontWeight: "bold", fontSize: 18, textAlign: "center" }}>{item?.name}</ThemedText>
                    <View>
                        <RatingBar label="Risk" value={5} activeColor="#FF4500" />
                        <RatingBar label="Reward" value={6} activeColor="#FF8C00" />
                        <RatingBar label="Liquidity" value={6} activeColor="#FFD700" />
                        <RatingBar label="Tax" value={6} activeColor="gray" />
                    </View>
                    <View>
                        <ThemedText style={{ fontSize: 18, fontWeight: "bold" }}>Advantages:</ThemedText>
                        <ThemedText style={{ color: "green" }}>• {item?.advantage}</ThemedText>

                        {/* Disadvantages Section */}
                        <ThemedText style={{ fontSize: 18, fontWeight: "bold" }}>Disadvantages:</ThemedText>

                        <ThemedText style={{ color: "red" }}>• {item?.disadvantage}</ThemedText>

                    </View>
                </View>
            </View>
        </ThemedView>
    ));
}

const styles = StyleSheet.create({
    cardInfo: {
        borderRadius: 20,
        fontWeight: "600",
        fontFamily: "FredokaSemiBold"
    },
})