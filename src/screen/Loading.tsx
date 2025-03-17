import LottieView from "lottie-react-native";
import { ThemedView } from "../components/ThemedView";
import Loadinganimation from "../assets/Animations/LoadingAnimation.json"
import { useRef } from "react";

export default function Loading() {
    const animation = useRef<LottieView>(null);
    return (
        <ThemedView >
            <LottieView
                loop
                autoPlay
                ref={animation}
                style={{
                    width: 350,
                    height: 400,
                }}
                source={Loadinganimation}
            />
        </ThemedView>
    )
}