import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";
import { useThemeColor } from "../hooks/useThemeColor";
import { useDefaultStyles } from "../hooks/useDefaultStyles";
import { ThemedText } from "./ThemedText";
import { removeData } from "../store/storage";

const ProgressPathHeader = () => {
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    const defaultColor = useDefaultStyles()
    useEffect(() => {
        (async () => { await removeData("user_info") })()
    }, [])
    return (
        <View style={[styles.container, { backgroundColor: background }]}>
            {/* Top Icons Row */}
            <View style={styles.topIcons}>
                <View style={styles.iconGroup}>
                    <FontAwesome6 name="fire" size={22} color="#ff8c00" />
                    <ThemedText style={styles.counter}>8</ThemedText>
                </View>

                <View style={styles.iconGroup}>
                    <FontAwesome6 name="gem" size={22} color="#00aaff" />
                    <ThemedText style={styles.counter}>205</ThemedText>
                </View>

                <View style={styles.iconGroup}>
                    <FontAwesome6 name="heart" size={22} color="#ff3333" />
                    <ThemedText style={styles.counter}>5</ThemedText>
                </View>
            </View>

            {/* Green Banner */}
            <View style={[styles.banner, { ...defaultColor?.defaultBox, backgroundColor: "#F58024" }]}>
                <ThemedText style={styles.sectionText}>Level 1</ThemedText>
                <ThemedText style={styles.title}>Creating Emergancy Corpus</ThemedText>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        paddingTop: 45,
        paddingHorizontal: 16,
    },
    topIcons: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
        marginBottom: 10,
    },
    iconGroup: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 10,
    },
    counter: {
        fontSize: 16,
        fontWeight: "bold",
        marginLeft: 5,
    },
    banner: {
        backgroundColor: "#38c535",
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 20,
        alignItems: "center",
    },
    sectionText: {
        fontSize: 12,
        color: "#e0ffe0",
        fontWeight: "bold",
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
    },
});

export default ProgressPathHeader;
