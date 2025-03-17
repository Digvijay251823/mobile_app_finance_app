import { ScrollView } from "react-native";
import GameLevelsPath from "../../../assets/GameLevelPath";
import { ThemedView } from "../../../components/ThemedView";
import { useThemeColor } from "../../../hooks/useThemeColor";
import ProgressPathHeader from "../../../components/ProgressPathHeader";
import { getData } from "../../../store/storage";
import { useEffect } from "react";
export default function Home() {
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    useEffect(() => {
        (async () => {
            // await keychain?.resetGenericPassword()
            const user = await getData("user_info")
            console.log(user)
        })()
    }, [])
    return (
        <ThemedView style={{ flex: 1, justifyContent: 'center', backgroundColor: background }}>
            <ProgressPathHeader />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center' }}>
                <GameLevelsPath />
            </ScrollView>
        </ThemedView>
    )
}
