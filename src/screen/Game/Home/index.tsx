import { ScrollView, View } from "react-native";
import GameLevelsPath from "../../../assets/GameLevelPath";
import { ThemedView } from "../../../components/ThemedView";
import { useThemeColor } from "../../../hooks/useThemeColor";
import ProgressPathHeader from "../../../components/ProgressPathHeader";
export default function Home() {
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    return (
        <ThemedView style={{ flex: 1, justifyContent: 'center', backgroundColor: background }}>
            <ProgressPathHeader />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center' }}>
                <GameLevelsPath />
            </ScrollView>
        </ThemedView>
    )
}
