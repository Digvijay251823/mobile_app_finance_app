import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import * as Progress from 'react-native-progress';
import { useDefaultStyles } from '../../../../hooks/useDefaultStyles';
import { ThemedText } from '../../../ThemedText';
import { showToast } from '../../../../store/reducers/ToastSlicer';
import { useDispatch } from 'react-redux';

interface ProgressPieProps {
    id: string
    size?: number;
    assetType: string;
    disable?: boolean;
    strokeWidth?: number;
    current_period: number;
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
    hovered = false,
    strokeWidth = 10,
    current_period = 1,
    duration = 0,
    backgroundColor = '#ddd',
    collectHandler,
    progressColor = '#3498db',
}) => {
    const defaultStyles = useDefaultStyles()
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const dispatch = useDispatch();
    const [progress, setProgress] = useState(current_period ? current_period === duration ? 0 : current_period / 30000 : 1);

    useEffect(() => {
        if (current_period >= duration) return;
        const totalTime = current_period > 0 ? 30000 * duration - current_period : 30000 * duration;
        const intervalTime = 1000;
        let elapsedTime = current_period ? current_period * 30000 : 0;
        const timer = setInterval(() => {
            elapsedTime += intervalTime;
            const newProgress = Math.max(1 - elapsedTime / totalTime, 0);
            setProgress(newProgress);
            if (newProgress === 0) {
                clearInterval(timer);
            }
        }, intervalTime);

        return () => clearInterval(timer);
    }, [duration, current_period]);

    function handleCleanProgress() {
        collectHandler(id)
        if (progress === 0) {
            setProgress(1)
        } else {
            dispatch(showToast({ message: "Do you want to collect the amount youll have to pay penalty", type: "error" }))
        }
    }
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
                <TouchableOpacity onPress={() => handleCleanProgress()} disabled={disable}>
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
