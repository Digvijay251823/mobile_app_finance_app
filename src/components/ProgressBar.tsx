import { View } from "react-native";
import { useEffect, useState } from "react";
import * as Progress from "react-native-progress";
import { useDispatch, useSelector } from "react-redux";
import { ThemedText } from "./ThemedText";
import { useDefaultStyles } from "../hooks/useDefaultStyles";
import { RootState } from "../store";

export default function ProgressBar({ disabled }: { disabled: boolean }) {
    const totalTime = 30 * 1000; // 30 seconds in milliseconds
    const updateInterval = 100; // Update every 100ms
    const [progress, setProgress] = useState(0);
    const partitions = 10; // Number of divisions
    const period = useSelector((state: RootState) => state.progress)
    useEffect(() => {
        if (period?.disabled) return;
        let elapsed = 0;
        const interval = setInterval(() => {
            elapsed += updateInterval;
            setProgress(elapsed / totalTime);
            if (elapsed >= totalTime && period?.current_month <= 11) {
                clearInterval(interval);
                setTimeout(() => {
                    setProgress(0); // Reset progress
                }, 500); // Small delay before restarting
            }
        }, updateInterval);
        return () => clearInterval(interval); // Cleanup on unmount
    }, [period?.disabled, period?.current_month]); // Restart when `currentMonth` updates

    return (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <ThemedText style={{ fontFamily: "FredokaSemiBold", fontWeight: "bold", fontSize: 15 }}>
                {period?.current_month} Month of 1 Year
            </ThemedText>

            <View style={{ position: "relative" }}>
                {/* Main Progress Bar */}
                <Progress.Bar
                    progress={progress}
                    width={200}
                    height={10}
                    borderRadius={20}
                    color={disabled ? "gray" : "#F58024"}
                    unfilledColor="#ddd"
                    borderWidth={0}
                    animated
                />

                {/* Partition Lines */}
                <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, flexDirection: "row" }}>
                    {Array.from({ length: partitions - 1 }).map((_, index) => (
                        <View
                            key={index}
                            style={{
                                position: "absolute",
                                left: `${((index + 1) / partitions) * 100}%`, // Distribute evenly
                                height: "100%",
                                width: 1.5, // Thin vertical line
                                backgroundColor: "black",
                                opacity: 0.5, // Slightly transparent
                            }}
                        />
                    ))}
                </View>
            </View>
        </View>
    );
}
