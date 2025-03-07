import { ThemedText } from "../../components/ThemedText";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function DownTooltip({ text }: { text: string }) {
    const background = useDefaultStyles();

    return (
        <View style={{ position: "relative", width: 258, height: 140, alignItems: "center", justifyContent: "center" }}>
            <Svg width={258} height={140} viewBox="0 0 258 140" fill="none">
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M46 0C20.5949 0 0 20.5949 0 46V80C0 105.405 20.5949 126 46 126H106.439L110.881 139.672L123.192 126H212C237.405 126 258 105.405 258 80V46C258 20.5949 237.405 0 212 0H46Z"
                    fill={background.container.backgroundColor}
                    stroke={background.borderGrayDefaultField.borderBottomColor}
                    strokeWidth={3}
                />
            </Svg>
            {/* Wrapped Text Inside Tooltip */}
            <View
                style={{
                    position: "absolute",
                    width: 220, // Keep text inside bounds
                    maxWidth: 220,
                    paddingHorizontal: 15,
                    paddingVertical: 10,
                    top: 20, // Adjust text positioning
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <ThemedText
                    style={{
                        fontFamily: "FredokaSemiBold",
                        fontSize: 16,
                        textAlign: "center",
                        lineHeight: 22,
                        flexShrink: 1,
                        flexWrap: "wrap",
                    }}
                    numberOfLines={4}
                    ellipsizeMode="tail"
                >
                    {text}
                </ThemedText>
            </View>
        </View>
    );
}
