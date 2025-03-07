import LottieView from "lottie-react-native";
import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, useColorScheme, View } from "react-native";
import EmergencySituationAnimation from "../../assets/Animations/PatientOnBed.json"
import TooltipLeft from "../../assets/tooltips/LeftTooltip";

export default function EmergencySituation() {
    const theme = useColorScheme()
    const animation = useRef<LottieView>(null);
    const bounceAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(bounceAnim, {
                    toValue: 10, // Slight bounce up
                    duration: 1000, // Speed similar to Tailwind
                    useNativeDriver: true,
                }),
                Animated.timing(bounceAnim, {
                    toValue: 0, // Back to normal
                    duration: 400,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);
    return (
        <View style={{ flex: 1, justifyContent: "center" }}>
            <View style={{ position: "absolute", top: 0 }}>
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
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: 'center', marginTop: "auto" }}>
                <Image source={require("../../assets/Professional.png")} style={styles.image} />
                <Animated.View
                    style={{
                        transform: [{ translateY: bounceAnim }],
                        borderRadius: 50,
                        alignItems: "center", marginBottom: 20
                    }}
                >
                    <TooltipLeft text="Imagine you need to set sidemoney for unexpected event This is you emergency corpus" height={290} width={230} />
                </Animated.View>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    image: {
        height: 150,
        width: 150,

    }
})