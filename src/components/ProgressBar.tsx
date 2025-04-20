import { View } from "react-native";
import { useEffect, useState } from "react";
import * as Progress from "react-native-progress";
import { useSelector } from "react-redux";
import { ThemedText } from "./ThemedText";
import { RootState } from "../store/rootReducer";

export default function ProgressBar({ level_period, disabled, setnextMonth }: { level_period: number, disabled: boolean, setnextMonth: () => void }) {
    const totalTime = 30 * 1000;
    const updateInterval = 500;
    const partitions = level_period;
    const period = useSelector((state: RootState) => state.progress);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (period?.disabled || disabled) return;

        let elapsed = 0;
        const interval = setInterval(() => {
            elapsed += updateInterval;
            setProgress(Math.min(elapsed / totalTime, 1));
            if (Math.min(elapsed / totalTime, 1) >= 0.95) {
                setnextMonth()
            }
        }, updateInterval);

        const timeout = setTimeout(() => {
            clearInterval(interval);
            setProgress(0);
        }, totalTime);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [disabled, period?.disabled, period?.current_month]);

    return (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <ThemedText style={{ fontFamily: "FredokaSemiBold", fontWeight: "bold", fontSize: 13 }}>
                {period?.current_month} Month of {partitions % 12 === 0 ? `${partitions / 12} Year` : `${partitions} Month`}
            </ThemedText>

            <View style={{ position: "relative" }}>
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
                <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, flexDirection: "row" }}>
                    {Array.from({ length: partitions - 1 }).map((_, index) => (
                        <View
                            key={index}
                            style={{
                                position: "absolute",
                                left: `${((index + 1) / partitions) * 100}%`,
                                height: "100%",
                                width: 1.5,
                                backgroundColor: "black",
                                opacity: 0.5,
                            }}
                        />
                    ))}
                </View>
            </View>
        </View>
    );
}
