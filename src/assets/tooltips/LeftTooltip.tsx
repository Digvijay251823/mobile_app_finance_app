import { ThemedText } from "../../components/ThemedText";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function TooltipLeft({ text, height, width }: { text: string, height: number, width: number }) {
    const background = useDefaultStyles();

    return (
        <View style={{ position: "relative", width, height, alignItems: "center", justifyContent: "center" }}>
            <Svg width={width} height={height} viewBox="0 0 368 187" fill="none">
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M76 0C52.804 0 34 18.804 34 42V83.75H0.15802L33.5 113L34 112.561V145C34 168.196 52.804 187 76 187H326C349.196 187 368 168.196 368 145V42C368 18.804 349.196 0 326 0H76Z"
                    fill={background?.container?.backgroundColor}
                    stroke={background?.borderGrayDefaultField?.borderBottomColor}
                    strokeWidth={4}
                />
            </Svg>
            {/* Text container placed inside bounds */}
            <View
                style={{
                    position: "absolute",
                    top: 90,
                    paddingHorizontal: 10,
                    left: 10,
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <ThemedText
                    style={{
                        fontFamily: "FredokaSemiBold",
                        fontSize: 15,
                        textAlign: "center",
                        fontWeight: "bold"
                    }}
                >
                    {text}
                </ThemedText>
            </View>
        </View>
    );
}
