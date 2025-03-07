import React from "react";
import { StyleSheet, View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons"
import { ThemedView } from "../components/ThemedView";
import { ThemedText } from "../components/ThemedText";
import { useThemeColor } from "../hooks/useThemeColor";
import { useDefaultStyles } from "../hooks/useDefaultStyles";

export default function Leaderboard() {
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    const defaultStyles = useDefaultStyles()
    const leaderboardData = [
        { rank: 1, name: "ECE", xp: 372, avatar: ("https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg"), badge: "100" },
        { rank: 2, name: "Swaroop Rahate", xp: 122, avatar: ("https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg"), badge: "thumbs-up" },
        { rank: 3, name: "Tejaswita", xp: 107, avatar: ("https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg"), badge: "owl" },
        { rank: 4, name: "dayana", xp: 76, avatar: null },
        { rank: 5, name: "наталья wfhtdf", xp: 74, avatar: null },
        { rank: 6, name: "Naisha Dey", xp: 56, avatar: null },
        { rank: 7, name: "Digvijay Edake", xp: 47, avatar: null },
    ];

    const renderLeaderboardItem = ({ item }: any) => (
        <View style={[styles.leaderboardItem, { borderWidth: 2, marginHorizontal: 10, marginVertical: 5, padding: 10, borderRadius: 20, borderColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, backgroundColor: background }]}>
            <ThemedText style={[styles.rank, item.rank <= 3 && styles.topRank]}>{item.rank}</ThemedText>
            <View style={styles.avatarContainer}>
                {item.avatar ? (
                    <Image src={item.avatar} style={styles.avatar} />
                ) : (
                    <View style={styles.placeholderAvatar}>
                        <ThemedText style={[styles.placeholderText]}>{item.name.charAt(0).toUpperCase()}</ThemedText>
                    </View>
                )}
                {item.badge && (
                    <View style={styles.badge}>
                        <Ionicons
                            name={item.badge === "thumbs-up" ? "thumbs-up" : "star"}
                            size={12}
                            color="white"
                        />
                    </View>
                )}
            </View>
            {/* Name */}
            <ThemedText style={[styles.name, { color: "gray" }]}>{item.name}</ThemedText>
            {/* XP */}
            <Text style={[styles.xp, { color: "gray" }]}>{item.xp} XP</Text>
        </View>
    );

    return (
        <ThemedView style={[styles.container, { backgroundColor: background }]}>
            <View style={{ borderBottomWidth: 2, borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, paddingVertical: 5 }}>
                <Text style={[styles.headerTitle, { textAlign: "center" }]}>League</Text>
            </View>

            <View style={styles.trophyContainer}>
                <Ionicons name="trophy-outline" size={40} color="#FFA500" />
                <Ionicons name="trophy-outline" size={40} color="#AAA" />
                <Ionicons name="trophy" size={40} color="#FFD700" />
                <Ionicons name="trophy-outline" size={40} color="#AAA" />
                <Ionicons name="trophy-outline" size={40} color="#AAA" />
            </View>

            {/* Leaderboard */}
            <FlatList
                data={leaderboardData}
                renderItem={renderLeaderboardItem}
                keyExtractor={(item) => item.rank.toString()}
                style={styles.leaderboard}
            />

            {/* Bottom Navigation */}
            <View style={styles.bottomNavigation}>
                <TouchableOpacity>
                    <Ionicons name="home-outline" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Ionicons name="trophy" size={24} color="#FFD700" />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Ionicons name="person-outline" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Ionicons name="notifications-outline" size={24} color="white" />
                </TouchableOpacity>
            </View>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 20
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    headerTitle: {
        fontSize: 16,
        color: "gray",
        fontWeight: "bold",
    },
    timerContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    timerText: {
        color: "#FFA500",
        marginLeft: 5,
    },
    subtitle: {
        color: "#AAA",
        marginVertical: 10,
        textAlign: "center",
    },
    trophyContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 20,
    },
    leaderboard: {
        flex: 1,
    },
    leaderboardItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    rank: {
        fontSize: 18,
        width: 30,
        textAlign: "center",
    },
    topRank: {
        color: "#FFD700",
        fontWeight: "bold",
    },
    avatarContainer: {
        marginHorizontal: 10,
        position: "relative",
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    placeholderAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#555",
        justifyContent: "center",
        alignItems: "center",
    },
    placeholderText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
    badge: {
        position: "absolute",
        bottom: 0,
        right: 0,
        backgroundColor: "#FFA500",
        borderRadius: 10,
        padding: 2,
    },
    name: {
        color: "white",
        flex: 1,
    },
    xp: {
        color: "white",
    },
    bottomNavigation: {
        flexDirection: "row",
        justifyContent: "space-around",
        paddingVertical: 10,
        borderTopWidth: 1,
        borderColor: "#333",
    },
});
