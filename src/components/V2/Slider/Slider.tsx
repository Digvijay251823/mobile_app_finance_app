import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    View,
    Text,
    FlatList,
    Dimensions,
    StyleSheet,
    Animated,
    Vibration,
    TouchableOpacity
} from "react-native";
import { getData } from "../../../store/storage";
import { useDispatch } from "react-redux";
import { setCurrentAccountValue } from "../../../store/reducers/AccountSlice";
import { showToast } from "../../../store/reducers/ToastSlicer";
import { sound } from "../../../utils/SoundPlayer";
import Entypo from "react-native-vector-icons/Entypo";
import { ThemedView } from "../../ThemedView";
import { useThemeColor } from "../../../hooks/useThemeColor";

const { width } = Dimensions.get("window");

interface MyCarouselProps {
    additionalScreens?: React.ReactNode[];
}

const Carousel: React.FC<MyCarouselProps> = ({ additionalScreens = [] }) => {
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef<FlatList<any>>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [introComplete, setIntroComplete] = useState(false);
    const background = useThemeColor({ dark: "rgb(31 41 55)", light: "white" }, "background");
    const arrowColors = useThemeColor({ dark: "white", light: "darkgray" }, "background");
    const dispatch = useDispatch();

    useEffect(() => {
        (async () => {
            const introComplete = getData("introComplete");
            if (await introComplete) {
                setIntroComplete(true);
            }
        })();
    }, []);

    const data = additionalScreens.map((screen, index) => ({
        type: "custom",
        id: `extra-${index}`,
        component: screen,
    }));

    useEffect(() => {
        if (currentIndex === 2) {
            dispatch(setCurrentAccountValue(100000));
            dispatch(showToast({ type: "info", message: "Salary Credited To Your Account" }));
        } else if (currentIndex === data.length - 1) {
            dispatch(setCurrentAccountValue(30000));
            sound?.play();
            Vibration.vibrate(300);
            dispatch(showToast({ type: "info", message: "You Left With ₹ 30000 after paying all your expenses" }));
        }
    }, [currentIndex]);

    const handleViewableItemsChanged = useCallback(({ viewableItems }: any) => {
        if (viewableItems.length > 0 && viewableItems[0].index !== null) {
            setCurrentIndex(viewableItems[0].index);
        }
    }, []);

    const goToSlide = (index: number) => {
        if (index >= 0 && index < data.length) {
            flatListRef.current?.scrollToIndex({ index, animated: true });
            // setCurrentIndex(index); ❌ unnecessary
        }
    };


    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={data}
                horizontal
                pagingEnabled
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.slide, { width }]}>{item.component}</View>
                )}
                scrollEnabled={false}
                onViewableItemsChanged={handleViewableItemsChanged}
                viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
            />

            <View style={styles.navigation}>
                {/* Back Button */}
                <TouchableOpacity
                    onPress={() => goToSlide(currentIndex - 1)}
                    disabled={currentIndex === 0}
                    style={[
                        [styles.navButton, { backgroundColor: background }],
                        currentIndex === 0 && styles.disabledButton,
                    ]}
                >

                    {currentIndex !== 0 && <Entypo name="arrow-left" size={28} color={currentIndex === 0 ? background : arrowColors} />}
                </TouchableOpacity>

                {/* Skip to Last Button */}
                <TouchableOpacity
                    onPress={() => goToSlide(data.length - 1)}
                    style={styles.skipButton}
                >
                    <Text style={[styles.skipText, { color: "gray", textDecorationLine: "underline" }]}>Skip to Main Part</Text>
                </TouchableOpacity>

                {/* Forward Button */}
                <TouchableOpacity
                    onPress={() => goToSlide(currentIndex + 1)}
                    disabled={currentIndex === data.length - 1}
                    style={[
                        [styles.navButton, { backgroundColor: background }],
                        currentIndex === data.length - 1 && styles.disabledButton,
                    ]}
                >
                    {currentIndex !== data.length - 1 && <Entypo name="arrow-right" size={28} color={currentIndex === data.length - 1 ? background : arrowColors} />}
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingBottom: 40,
        paddingTop: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    slide: {
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    navigation: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "80%",
    },
    navButton: {
        padding: 10,
        borderRadius: 10,
    },
    disabledButton: {
    },
    skipButton: {
        padding: 10,
    },
    skipText: {
        fontSize: 16,
        color: "#007bff",
    },
});

export default Carousel;
