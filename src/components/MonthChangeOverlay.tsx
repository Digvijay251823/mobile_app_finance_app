import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';

const { width, height } = Dimensions.get('window');

const MonthChange = () => {
    return (
        <ThemedView style={styles.container}>
            <LottieView
                source={require("../assets/Animations/MonthChange.json")}
                autoPlay
                loop
                style={styles.lottie}
            />
            <View style={{ gap: 1 }}>
                <ThemedText style={{ textAlign: "center", fontWeight: "bold", fontSize: 30, margin: 10, lineHeight: 40 }}>! Alert</ThemedText>
                <ThemedText style={{ textAlign: "center", fontWeight: "400", fontSize: 20, margin: 20, lineHeight: 30, color: "gray" }}>
                    You Are About To Enter Next Period...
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
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        zIndex: 999,
        justifyContent: 'center',
        alignItems: 'center',
    },
    lottie: {
        width: 350,
        height: 350,
    },
});

export default MonthChange;
