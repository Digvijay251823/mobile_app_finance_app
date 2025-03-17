import React, { useEffect, useRef, useState } from "react";
import { View, Text, FlatList, Dimensions, StyleSheet, Animated } from "react-native";
import Entypo from "react-native-vector-icons/Entypo";

const { width } = Dimensions.get("window");

const data = [
    { id: "1", color: "tomato" },
    { id: "2", color: "skyblue" },
    { id: "3", color: "gold" },
];

const Carousel = () => {
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef<FlatList>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        { useNativeDriver: false }
    );
    const handleViewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={data}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.assetId}
                onViewableItemsChanged={handleViewableItemsChanged}
                viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
                renderItem={({ item }) => (
                    <View style={[styles.slide, { backgroundColor: item.color }]}>
                        <Text style={styles.text}>{item.id}</Text>
                    </View>
                )}
            />
            <View style={styles.pagination}>
                {/* {data.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            { backgroundColor: index === currentIndex ? "black" : "gray" },
                        ]}
                    />
                ))} */}
                <Entypo name="arrow-left" size={24} color="black" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    slide: { width, height: 200, justifyContent: "center", alignItems: "center" },
    text: { fontSize: 24, fontWeight: "bold", color: "white" },
    pagination: { flexDirection: "row", marginTop: 10 },
    dot: { width: 10, height: 10, borderRadius: 5, marginHorizontal: 5 },
});

export default Carousel;
