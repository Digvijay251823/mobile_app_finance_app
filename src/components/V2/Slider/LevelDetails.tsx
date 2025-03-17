import { View } from "react-native";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
export default function LevelDetails({ title, description }: { title: string, description: string }) {
    const defaultColor = useDefaultStyles()
    return (
        <ThemedView style={{ height: "100%", width: "90%" }}>
            <ThemedText style={{ textAlign: "center", fontWeight: "bold", fontSize: 25 }}>{title}</ThemedText>
            <View style={{ flex: 1, justifyContent: "center" }} >
                <ThemedText style={[defaultColor?.defaultBox, { textAlign: "center", color: "gray", borderWidth: 1, padding: 20, fontSize: 18, fontWeight: "bold" }]}>{description}</ThemedText>
            </View>
        </ThemedView >
    )
}