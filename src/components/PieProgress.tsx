import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import * as Progress from 'react-native-progress';
import { ThemedText } from './ThemedText';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { decrementProgress, setProgress } from '../store/Fixed_Income_ProgressSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDefaultStyles } from '../hooks/useDefaultStyles';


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
    disable = true,
    name,
    assetType,
    hovered = false,
    strokeWidth = 10,
    duration = 360000,
    backgroundColor = '#ddd',
    collectHandler,
    progressColor = '#3498db',
}) => {
    // const [currentProgress, setCurrentProgress] = useState(1);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const dispatch = useDispatch()
    const currentProgress = useSelector((state: RootState) => state.Fixed_timerReducer[assetType]?.[id] ?? 1); // Get individual FD progress
    const progress = useSelector((state: RootState) => state?.progress?.progress)
    const defaultStyles = useDefaultStyles()
    useEffect(() => {
        const loadProgress = async () => {
            try {
                const savedProgress = await AsyncStorage.getItem(`progress_${assetType}_${id}`);
                console.log(savedProgress)
                if (savedProgress !== null) {
                    setProgress({ assetType, id, progress: JSON.parse(savedProgress) });
                }
            } catch (error) {
                console.error("Failed to load progress:", error);
            }
        };

        loadProgress();
    }, []);

    useEffect(() => {
        if (disable) return;
        dispatch(setProgress({ assetType, id, progress: 1 }));
        const intervalTime = 2000;
        const step = 1 / (duration * 30 * 1000 / intervalTime);

        if (currentProgress <= 0) return;

        intervalRef.current = setInterval(() => {
            dispatch(decrementProgress({ assetType, id, step }));
            // setCurrentProgress((prev) => Math.max(0, prev - step));
        }, intervalTime);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [duration, disable]);

    useEffect(() => {
        // if (disable) setCurrentProgress(1);
        setProgress({ assetType: assetType, id: id, progress: 1 });
    }, [disable]);

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const animationRef = useRef<Animated.CompositeAnimation | null>(null);

    useEffect(() => {
        if (currentProgress === 0) {
            if (!animationRef.current) {
                animationRef.current = Animated.loop(
                    Animated.sequence([
                        Animated.timing(scaleAnim, {
                            toValue: 1.2,
                            duration: 1000,
                            useNativeDriver: false, // ✅ Fix: useNativeDriver must be false for scale
                        }),
                        Animated.timing(scaleAnim, {
                            toValue: 1,
                            duration: 1000,
                            useNativeDriver: false,
                        }),
                    ])
                );
                animationRef.current.start();
            }
        } else {
            animationRef.current?.stop();
            animationRef.current = null;
            scaleAnim.setValue(1);
        }
    }, [currentProgress]);

    return (
        <View style={styles.mainContainer}>
            <Animated.View
                style={{ alignItems: 'center', transform: [{ scale: scaleAnim }] }}
            >
                <View style={styles.container}>
                    <Progress.Pie
                        progress={currentProgress}
                        size={size}
                        color={hovered || currentProgress < 1 || !disable ? progressColor : defaultStyles?.borderGrayDefaultField?.borderBottomColor}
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
