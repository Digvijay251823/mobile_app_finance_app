import LottieView from "lottie-react-native";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";
import { useRef } from "react";
import EmergencySituationAnimation from "../../../assets/Animations/PatientOnBed.json"

export default function LevelDetails({ title, animations, description }: { title: string, animations: string, description: string }) {
    const animation = useRef<LottieView>(null);
    return (
        <ThemedView style={{ height: "100%", width: "90%" }}>
            <ThemedText style={{ textAlign: "center", fontWeight: "bold", fontSize: 25 }}>{title}</ThemedText>
            <LottieView
                loop
                autoPlay
                ref={animation}
                style={{
                    width: 350,
                    height: 400,
                }}
                source={EmergencySituationAnimation}
            />
            <ThemedText style={{ textAlign: "center", color: "gray" }}>{description}</ThemedText>
        </ThemedView>
    )
}