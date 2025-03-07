import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useDefaultStyles } from "../hooks/useDefaultStyles";
import { ThemedView } from "../components/ThemedView";
import TimeAndMoney from "../assets/Icon/TimeAndMoney";
import { ThemedText } from "../components/ThemedText";
import { useThemeColor } from "../hooks/useThemeColor";

const FeedScreen = () => {
    const defaultStyles = useDefaultStyles()
    const borderBox = useDefaultStyles()
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    return (
        <ThemedView style={[styles.container, { backgroundColor: background }]}>
            <View style={{ borderBottomWidth: 2, borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, paddingVertical: 5 }}>
                <ThemedText style={{ textAlign: "center", fontWeight: 600, color: "gray" }}>Feed</ThemedText>
            </View>
            <ScrollView style={{ gap: 50, paddingVertical: 20, padding: 20 }}>
                <View style={borderBox?.defaultBox}>
                    <View style={{ backgroundColor: "pink", borderStartStartRadius: 10, borderEndStartRadius: 10, alignItems: "center" }}>
                        <TimeAndMoney height={150} width={200} />
                    </View>
                    <View style={{ borderTopColor: borderBox?.borderGrayDefaultField?.borderBottomColor, borderTopWidth: 2, padding: 10 }}>
                        <ThemedText style={{ color: "gray", fontSize: 15, fontWeight: 600 }}>4 min</ThemedText>
                        <ThemedText>See how finances grows by time start playing the game</ThemedText>
                    </View>
                </View>
            </ScrollView>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: 20 },
    feedCard: { padding: 15, borderRadius: 10, marginBottom: 15 },
    feedImage: { width: "100%", height: 100, borderRadius: 10 },
    time: { color: "#bbb", marginTop: 5 },
    feedText: { color: "#fff", marginTop: 5 },
    sectionTitle: { color: "#fff", fontSize: 16, fontWeight: "bold", marginBottom: 10 },
    suggestionCard: { backgroundColor: "#1E1E1E", padding: 10, borderRadius: 10, width: 120, marginRight: 10, alignItems: "center" },
    avatar: { width: 50, height: 50, borderRadius: 25, marginBottom: 5 },
    username: { color: "#fff", fontWeight: "bold" },
    subtext: { color: "#bbb", fontSize: 12, marginBottom: 5 },
    followButton: { backgroundColor: "#4A90E2", padding: 5, borderRadius: 5 },
    followText: { color: "#fff", fontSize: 12 },
    bottomNav: { flexDirection: "row", justifyContent: "space-around", padding: 10, backgroundColor: "#1E1E1E", position: "absolute", bottom: 0, width: "100%" },
    navItem: { padding: 10 },
    navIcon: { color: "#fff" },
});

export default FeedScreen;
