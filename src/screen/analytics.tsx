import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { LineChart, PieChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons"
import { ThemedView } from "../components/ThemedView";
import { ThemedText } from "../components/ThemedText";
import { useThemeColor } from "../hooks/useThemeColor";
import { useDefaultStyles } from "../hooks/useDefaultStyles";


const screenWidth = Dimensions.get("window").width;

function Analytics() {
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    const defaultStyles = useDefaultStyles()
    const recentLogs = [
        { id: "1", date: "2025-01-20", score: 85, outcome: "Win" },
        { id: "2", date: "2025-01-18", score: 72, outcome: "Loss" },
        { id: "3", date: "2025-01-17", score: 95, outcome: "Win" },
        { id: "4", date: "2025-01-15", score: 60, outcome: "Loss" },
    ];

    const lineChartData = {
        labels: ["Jan 1", "Jan 5", "Jan 10", "Jan 15", "Jan 20"],
        datasets: [
            {
                data: [70, 85, 90, 60, 95],
                color: () => `rgba(63, 191, 127, 1)`,
                strokeWidth: 2,
            },
        ],
    };

    const pieChartData = [
        { name: "Wins", population: 8, color: "#4CAF50", legendFontColor: "#4CAF50", legendFontSize: 12 },
        { name: "Losses", population: 2, color: "#F44336", legendFontColor: "#F44336", legendFontSize: 12 },
    ];

    return (
        <ThemedView style={[styles.container, { backgroundColor: background }]}>
            <View style={{ borderBottomWidth: 2, borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, paddingVertical: 5 }}>
                <ThemedText style={{ textAlign: "center", fontWeight: 600, color: "gray" }}>Game Analytics</ThemedText>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} style={{ padding: 10 }}>
                <View style={styles.metricsContainer}>
                    <View style={[styles.metricCard, defaultStyles?.defaultBox]}>
                        <Ionicons name="game-controller-outline" size={30} color="#4CAF50" />
                        <ThemedText style={styles.metricTitle}>Games Played</ThemedText>
                        <ThemedText style={styles.metricValue}>20</ThemedText>
                    </View>
                    <View style={[styles.metricCard, defaultStyles?.defaultBox]}>
                        <Ionicons name="trophy-outline" size={30} color="#FFD700" />
                        <ThemedText style={styles.metricTitle}>Wins</ThemedText>
                        <ThemedText style={styles.metricValue}>15</ThemedText>
                    </View>
                    <View style={[styles.metricCard, defaultStyles?.defaultBox]}>
                        <Ionicons name="trending-up-outline" size={30} color="#03A9F4" />
                        <ThemedText style={styles.metricTitle}>Accuracy</ThemedText>
                        <ThemedText style={styles.metricValue}>75%</ThemedText>
                    </View>
                    <View style={[styles.metricCard, defaultStyles?.defaultBox]}>
                        <Ionicons name="flame-outline" size={30} color="#FF5722" />
                        <ThemedText style={styles.metricTitle}>Streak</ThemedText>
                        <ThemedText style={styles.metricValue}>5</ThemedText>
                    </View>
                </View>
                <View style={{ gap: 15 }}>
                    <View style={{ borderWidth: 2, borderColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, borderRadius: 10, padding: 10 }}>
                        <ThemedText style={styles.sectionTitle}>Score Progress</ThemedText>
                        <LineChart
                            data={lineChartData}
                            width={screenWidth - 70}
                            height={220}
                            chartConfig={{
                                backgroundGradientFrom: background,
                                backgroundGradientTo: background,
                                color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
                            }}
                            style={styles.chart}
                        />
                    </View>
                    <View style={{ borderWidth: 2, borderColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, borderRadius: 10, padding: 10 }}>
                        <ThemedText style={styles.sectionTitle}>Win/Loss Ratio</ThemedText>
                        <PieChart
                            data={pieChartData}
                            width={screenWidth - 40}
                            height={220}
                            chartConfig={{
                                color: () => `#FFF`,
                            }}
                            accessor="population"
                            backgroundColor="transparent"
                            paddingLeft="15"
                        />
                    </View>
                    {/* Activity Logs */}
                    <View style={{ borderWidth: 2, borderColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, borderRadius: 10, padding: 10 }}>
                        <ThemedText style={styles.sectionTitle}>Recent Activity</ThemedText>
                        <View>{recentLogs?.map(item => <View style={styles.logItem} key={item.id}>
                            <ThemedText style={styles.logThemedText}>
                                {item.date}: {item.score} points ({item.outcome})
                            </ThemedText>
                        </View>)}
                        </View>
                    </View>
                </View>
            </ScrollView>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingBottom: 70,
        paddingTop: 20
    },
    header: {
        marginBottom: 20,
        fontFamily: "FredokaSemiBold"
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center"
    },
    subtitle: {
        fontSize: 14,
        marginTop: 5,
    },
    metricsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    metricCard: {
        width: "48%",
        borderRadius: 10,
        padding: 15,
        alignItems: "center",
        marginBottom: 15,
    },
    metricTitle: {
        color: "#AAA",
        fontSize: 14,
        marginTop: 10,
    },
    metricValue: {
        fontSize: 18,
        fontWeight: "500",
        color: "gray"
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "500",
        color: "gray"
    },
    chart: {
        borderRadius: 10,
        marginBottom: 20,
    },
    logItem: {
        padding: 10,
        borderRadius: 8,
        marginVertical: 5,
    },
    logThemedText: {
        fontSize: 14,
    },
});

export default Analytics;
