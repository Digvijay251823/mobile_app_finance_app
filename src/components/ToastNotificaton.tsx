
import React, { useState, useEffect } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ThemedText } from './ThemedText';
import Entypo from 'react-native-vector-icons/Entypo';
import { RootState } from '../store';
import { useThemeColor } from '../hooks/useThemeColor';
import { hideToast } from '../store/reducers/ToastSlicer';

const Toast = () => {
    const dispatch = useDispatch()
    const [fadeAnim] = useState(new Animated.Value(0)); // Initial opacity 0
    const toastState = useSelector((state: RootState) => state.toast)
    const themeColor = useThemeColor({ dark: toastState?.type === "success" ? "rgb(5 46 22)" : toastState.type === "error" ? "rgb(159 18 57)" : "rgb(30 58 138)", light: toastState?.type === "success" ? "rgb(220 252 231)" : toastState.type === "error" ? "rgb(255 228 230)" : "rgb(219 234 254)" }, 'background')
    console.log(toastState)
    useEffect(() => {
        if (toastState.isVisible) {
            // Fade in
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }).start();
            setTimeout(() => {
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }).start();
                dispatch(hideToast())
            }, 3000);
        }
    }, [toastState]);
    return (
        <Animated.View
            style={[
                styles.toastContainer,
                { opacity: fadeAnim, backgroundColor: themeColor },
            ]}
        >
            {toastState?.type === "success" ? <View style={{ flexDirection: "row", gap: 15, alignItems: "center", justifyContent: "space-between" }}>
                <AntDesign name="checkcircle" size={28} color="rgb(74 222 128)"
                />
                <ThemedText style={styles.toastText}>{toastState.message}</ThemedText>
            </View> : toastState?.type === "error" ? <View style={{ flexDirection: "row", gap: 15, alignItems: "center", justifyContent: "space-between" }}>
                <Entypo name="circle-with-cross" size={28} color="rgb(251 113 133)" />
                <ThemedText style={styles.toastText}>{toastState.message}</ThemedText>
            </View> : <View style={{ flexDirection: "row", gap: 15, alignItems: "center", justifyContent: "space-between" }}>
                <AntDesign name="infocirlce" size={28} color="rgb(96 165 250)" />
                <ThemedText style={styles.toastText}>{toastState.message}</ThemedText>
            </View>}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    toastContainer: {
        position: 'absolute',
        left: 20,
        right: 20,
        top: 0,
        marginTop: 70,
        padding: 10,
        paddingVertical: 15,
        borderRadius: 15,
        flexDirection: "row",
        alignItems: 'center',
        zIndex: 2500
    },
    toastText: {
        flex: 1,
        fontFamily: "FredokaSemiBold",
    },

});

export default Toast;
