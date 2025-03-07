import { Animated, Image, StyleSheet, View } from "react-native";
import DownTooltip from "../../assets/tooltips/DownTooltip";
import { useEffect, useRef } from "react";

export default function MentorIntro() {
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
                <DownTooltip text="Hi!! This is Josh, your mentor in this journey of creating wealth" />
            </Animated.View>
            <Image source={require("../../assets/Professional.png")} style={styles.image} />
        </View>
    )
}

const styles = StyleSheet.create({
    image: {
        height: 200,
        width: 200,

    }
})