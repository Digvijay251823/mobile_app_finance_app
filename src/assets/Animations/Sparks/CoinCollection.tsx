import { Modal, View, TouchableOpacity, Text, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import { ThemedText } from "../../../components/ThemedText";
import { useThemeColor } from "../../../hooks/useThemeColor";

export default function CoinCollectionModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const background = useThemeColor({ dark: "black", light: "white" }, "background")
    return (
        <Modal visible={isOpen} transparent animationType="fade">
            <View style={[styles.overlay]}>
                <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                    <LottieView
                        source={require("../AnimationCoinCollect.json")}
                        autoPlay
                        loop={false}
                        speed={0.4}
                        onAnimationFinish={(isCancelled) => {
                            if (!isCancelled) {
                                onClose()
                            }
                        }}
                        style={[styles.animation, { transform: [{ rotate: "16deg" }] }]}
                    />

                    <ThemedText style={{ backgroundColor: background, borderRadius: 30, padding: 20, position: "absolute", bottom: 200, textAlign: 'center', width: "90%", fontWeight: "bold", fontSize: 25 }}>After Paying The Expenses You Left With This Amount To Invest</ThemedText>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
        top: 0
    },
    animation: {
        width: 700,
        height: 700,
        marginBottom: 180,
    },
    buttonText: {
        color: "black",
        fontWeight: "bold",
    },
});
