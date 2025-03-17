import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import * as Progress from 'react-native-progress';
import { useSelector } from 'react-redux';
import { useDefaultStyles } from '../../../../hooks/useDefaultStyles';
import { ThemedText } from '../../../ThemedText';
import { RootState } from '../../../../store/rootReducer';

interface ProgressPieProps {
    id: string
    size?: number;
    assetType: string;
    disable?: boolean;
    strokeWidth?: number;
    hovered: boolean;
    duration?: number;
    backgroundColor?: string;
    name: string;
    collectHandler: (id: string) => void;
    progressColor?: string;
}

const ProgressPie: React.FC<ProgressPieProps> = ({
    id,
    size = 100,
    disable = false,
    name,
    assetType,
    hovered = false,
    strokeWidth = 10,
    duration = 0,
    backgroundColor = '#ddd',
    collectHandler,
    progressColor = '#3498db',
}) => {
    const defaultStyles = useDefaultStyles()
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const [progress, setProgress] = useState(1);
    useEffect(() => {
        const totalTime = 30000 * duration; // Total duration in milliseconds
        const intervalTime = 1000; // Update every second
        let elapsedTime = 0;

        const timer = setInterval(() => {
            elapsedTime += intervalTime;
            const newProgress = Math.max(1 - elapsedTime / totalTime, 0);
            setProgress(newProgress);
            if (newProgress === 0) {
                clearInterval(timer);
            }
        }, intervalTime); // Run every second

        return () => clearInterval(timer);
    }, [duration]);


    return (
        <View style={styles.mainContainer}>
            <Animated.View
                style={{ alignItems: 'center', transform: [{ scale: scaleAnim }] }}
            >
                <View style={styles.container}>
                    <Progress.Pie
                        progress={progress}
                        size={size}
                        color={hovered || progress < 1 || !disable ? progressColor : defaultStyles?.borderGrayDefaultField?.borderBottomColor}
                        borderWidth={strokeWidth}
                        unfilledColor={backgroundColor}
                    />
                    <View style={styles.textContainer}>
                        <ThemedText>
                            {duration % 12 === 0 ? `${duration / 12} Year` : `${duration} Month`}
                        </ThemedText>
                    </View>
                </View>
                <TouchableOpacity onPress={() => collectHandler(id)} disabled={disable}>
                    <ThemedText style={styles.collectText}>collect</ThemedText>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
    container: {
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
    },
    textContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
    },
    collectText: {
        fontSize: 15,
        color: "gray",
        fontWeight: "bold",
    },
});

export default ProgressPie;
