import LottieView from "lottie-react-native";
import { useEffect, useRef, useState } from "react";
import { Animated, Image, StyleSheet, View } from "react-native";
import spark2 from "../../assets/Animations/Sparks/Spark2.json"
import Spark3 from "../../assets/Animations/Sparks/Spark3.json"
import DownTooltip from "../../assets/tooltips/DownTooltip";

export default function WelcomeScreen() {
    const [welcomeText, setWelcomeText] = useState(false)
    const animation = useRef<LottieView>(null);
    const bounceAnim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        if (!welcomeText) {
            setTimeout(() => {
                setWelcomeText(true)
            }, 3000)
        }
        return () => setWelcomeText(false)
    }, [])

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
        <View style={{ flex: 1, alignItems: "center", }}>

            <View style={{ flexWrap: "wrap", flexDirection: "row", alignItems: "center" }}>
                <LottieView
                    autoPlay
                    ref={animation}
                    style={{
                        width: 100,
                        height: 100,
                    }}
                    source={Spark3}
                />
                <LottieView
                    autoPlay
                    ref={animation}
                    style={{
                        width: 200,
                        height: 200,
                    }}
                    source={spark2}
                />
            </View>
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <Animated.View
                    style={{
                        transform: [{ translateY: bounceAnim }],
                        width: "100%",
                        height: 100,
                        borderRadius: 50,
                        alignItems: "center", marginBottom: 20
                    }}
                >
                    <DownTooltip text={welcomeText ? "Huray !! We are one step behind to start our journey" : "Welcome To The Journey Of Investing"} />
                </Animated.View>
                <Image source={require('../../assets/Professional.png')} style={styles.image} />
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    image: {
        height: 200,
        width: 200,

    }
})
