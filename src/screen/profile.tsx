import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, useWindowDimensions, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import LinearGradient from 'react-native-linear-gradient';
import { useDefaultStyles } from '../hooks/useDefaultStyles';
import FontAwesome5 from "react-native-vector-icons/FontAwesome5"
import { ThemedView } from '../components/ThemedView';
import { ThemedText } from '../components/ThemedText';
import { getData, removeData } from '../store/storage';
import { useNavigation } from '@react-navigation/native';
import { useThemeColor } from '../hooks/useThemeColor';
const ProfilePage = () => {
    const defaultStyles = useDefaultStyles()
    const window = useWindowDimensions()
    const [userDetails, setUserDetails] = useState<any>({})
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")

    useEffect(() => {
        (async () => {
            const user: any = await getData("user_info")
            setUserDetails(JSON.parse(user))
        })()
    }, [])


    return (
        <ThemedView style={[styles.container, { backgroundColor: background }]}>
            <LinearGradient colors={[background, '#F58024']} style={{ height: 250, alignItems: "center", justifyContent: "center" }}>
                <Image src={userDetails?.photo} style={{ height: 100, width: 100, borderRadius: 100 }} />
                <ThemedText style={{ fontSize: 24, fontWeight: "bold", color: "white" }}>{userDetails?.name}</ThemedText>
                <ThemedText style={{ fontSize: 15, fontWeight: "bold", color: "white" }}>{userDetails?.email}</ThemedText>
            </LinearGradient>
            <View style={{ flexDirection: "row", flexWrap: "wrap", width: "100%", gap: 10, justifyContent: "center" }}>
                <View style={{ borderWidth: 2, borderColor: defaultStyles.borderGrayDefaultField.borderEndColor, borderRadius: 10, alignItems: "center", padding: 10, width: window.width / 2 - 20 }}>
                    <Svg stroke="currentColor" fill="orange" stroke-width="0" viewBox="0 0 1024 1024" height="30px" width="30px" ><Path d="M848 359.3H627.7L825.8 109c4.1-5.3.4-13-6.3-13H436c-2.8 0-5.5 1.5-6.9 4L170 547.5c-3.1 5.3.7 12 6.9 12h174.4l-89.4 357.6c-1.9 7.8 7.5 13.3 13.3 7.7L853.5 373c5.2-4.9 1.7-13.7-5.5-13.7z"></Path></Svg>

                    <ThemedText style={{ fontFamily: "FredokaSemiBold", fontSize: 20, fontWeight: "bold" }}>15</ThemedText>
                    <ThemedText style={{ fontFamily: "FredokaSemiBold", fontSize: 15, color: "gray", fontWeight: "bold" }}>Streak Days</ThemedText>
                </View>
                <View style={{ borderWidth: 2, borderColor: defaultStyles.borderGrayDefaultField.borderEndColor, borderRadius: 10, alignItems: "center", padding: 10, width: window.width / 2 - 20 }}>
                    <FontAwesome5 name="trophy" size={24} color="orange" />
                    <ThemedText style={{ fontFamily: "FredokaSemiBold", fontSize: 20, fontWeight: "bold" }}>Gold</ThemedText>
                    <ThemedText style={{ fontFamily: "FredokaSemiBold", fontSize: 15, color: "gray", fontWeight: "bold" }}>Current League</ThemedText>
                </View>
            </View>
            <View style={{ borderWidth: 2, borderColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, borderRadius: 10, padding: 10, margin: 15 }}>
                <ThemedText style={{ fontFamily: "FredokaSemiBold", fontSize: 20, color: "gray", width: "100%" }}>Badges</ThemedText>
                <View style={{ flexDirection: 'row', width: "100%", gap: 10, justifyContent: "center", padding: 10 }}>
                    <Image
                        source={require('../assets/Badges/Badge1.jpg')}
                        style={{ height: 100, width: 100, borderRadius: 20 }}
                    />
                    <Image
                        source={require('../assets/Badges/Badge2.jpg')}
                        style={{ height: 100, width: 100, borderRadius: 20 }}
                    />
                    <Image
                        source={require('../assets/Badges/Badge3.jpg')}
                        style={{ height: 100, width: 100, borderRadius: 20 }}
                    />
                </View>
            </View>

        </ThemedView >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 10
    },
    header: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#F58024',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#FFF',
        marginBottom: 10,
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFF',
    },
    level: {
        fontSize: 16,
        color: '#FFEBD4',
    },
    progressSection: {
        margin: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    progressBarContainer: {
        backgroundColor: '#EEE',
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressBar: {
        height: 20,
        width: '70%',
        backgroundColor: '#F58024',
    },
    progressText: {
        textAlign: 'center',
        marginTop: 5,
        fontSize: 14,
        color: '#777',
    },
    achievementsSection: {
        margin: 20,
    },
    headerTitle: {
        fontSize: 16,
        color: "gray",
        fontWeight: "bold",
    },
    badgesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
    },
    editProfileSection: {
        margin: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        backgroundColor: '#F9F9F9',
    },
    saveButton: {
        backgroundColor: '#F58024',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },

    achievement: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },
    achievementInfo: {
        flex: 1,
        marginHorizontal: 10,
    },
    achievementTitle: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
    achievementSubtitle: {
        color: "#AAA",
        fontSize: 14,
    },
    statsContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "100%",
    },
    stat: {
        alignItems: "center",
    },
    statValue: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
    statLabel: {
        color: "#AAA",
        fontSize: 14,
    },
    section: {
        marginBottom: 20,
        marginTop: 20
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    sectionAction: {
        color: "#4CAF50",
        fontSize: 14,
    },

    badge: {
        width: 60,
        height: 60,
    },
    progress: {
        height: "100%",
        backgroundColor: "#4CAF50",
    },
    achievementProgress: {
        color: "white",
        fontSize: 14,
    },
});

export default ProfilePage;
