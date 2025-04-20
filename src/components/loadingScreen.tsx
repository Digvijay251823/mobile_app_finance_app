import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';

const { width, height } = Dimensions.get('window');

const LoadingOverlay = () => {
    return (
        <ThemedView style={styles.container}>
            <LottieView
                source={require("../assets/Animations/LoadingAnimation.json")}
                autoPlay
                loop
                style={styles.lottie}
            />
            <View style={{ gap: 1 }}>
                <ThemedText style={{ textAlign: "center", fontWeight: "bold", fontSize: 30, margin: 10, lineHeight: 40 }}>Loading...</ThemedText>
                <ThemedText style={{ textAlign: "center", fontWeight: "400", fontSize: 20, margin: 20, lineHeight: 30, color: "gray" }}>
                    Financial freedom starts with knowledge. And you’re about to unlock it—one level at a time.
                </ThemedText>
            </View>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        width,
        height,
        zIndex: 999,
        justifyContent: 'center',
        alignItems: 'center',
    },
    lottie: {
        width: 350,
        height: 350,
    },
});

export default LoadingOverlay;
