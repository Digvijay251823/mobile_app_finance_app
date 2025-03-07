import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    View,
    Text,
    FlatList,
    Dimensions,
    StyleSheet,
    Animated,
} from "react-native";
import { getData } from "../../../store/storage";
import { setCurrentAccountValue, updateBalances } from "../../../store/AccountSlice";
import { showToast } from "../../../store/ToastSlicer";
import { useDispatch } from "react-redux";

const { width } = Dimensions.get("window");

interface MyCarouselProps {
    additionalScreens?: React.ReactNode[];
}

const Carousel: React.FC<MyCarouselProps> = ({ additionalScreens = [] }) => {
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef<FlatList<any>>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [introComplete, setIntroComplete] = useState(false)
    const dispatch = useDispatch()
    useEffect(() => {
        (async () => {
            const introComplete = getData("introComplete")
            if (await introComplete) {
                setIntroComplete(true)
            }
        })()
    }, [])

    const data = [
        ...additionalScreens.map((screen, index) => ({
            type: "custom",
            id: `extra-${index}`,
            component: screen,
        })),
    ]
    useEffect(() => {
        if (currentIndex === 2) {
            dispatch(setCurrentAccountValue(100000))
            dispatch(showToast({ type: "info", message: "Salary Credited To Your Account" }))
        } else if (currentIndex === additionalScreens?.length - 1) {
            dispatch(setCurrentAccountValue(30000))
            dispatch(showToast({ type: "info", message: 'You Left With ₹ 30000 after paying all your expenses' }))

        }

    }, [currentIndex])

    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        { useNativeDriver: false }
    );

    const handleViewableItemsChanged = useCallback(({ viewableItems }: any) => {
        console.log("cilcked")
        if (viewableItems.length > 0 && viewableItems[0].index !== null) {
            setCurrentIndex(viewableItems[0].index);
        }
    }, []);


    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={data}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                onScroll={handleScroll}
                onViewableItemsChanged={handleViewableItemsChanged}
                viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
                snapToInterval={width}
                snapToAlignment="center"
                decelerationRate="fast"
                renderItem={({ item }) => {
                    if (item.type === "color") {
                        return (
                            <View
                                style={[styles.slide, { backgroundColor: item.color, width: width }]}
                            >
                                <Text style={styles.text}>{item.id}</Text>
                            </View>
                        );
                    }
                    return <View style={[styles.slide, { width: width }]}>{item.component}</View>;
                }}
            />

            {/* Pagination Dots */}
            <View style={styles.pagination}>
                {data.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            { backgroundColor: index === currentIndex ? "black" : "gray" },
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", paddingBottom: 50, paddingTop: 20 },
    slide: {
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    text: { fontSize: 24, fontWeight: "bold", color: "white" },
    pagination: { flexDirection: "row", marginTop: 10 },
    dot: { width: 30, height: 8, borderRadius: 5, marginHorizontal: 5 },
});

export default Carousel;
