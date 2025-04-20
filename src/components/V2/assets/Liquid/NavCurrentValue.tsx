import { StyleSheet } from "react-native";
import { ThemedView } from "../../../ThemedView";
import { useDefaultStyles } from "../../../../hooks/useDefaultStyles";
import { ThemedText } from "../../../ThemedText";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { RootState } from "../../../../store/rootReducer";
import { setCurrentNav as SetCurrentNavIndex, setPreviousNav as SetPreviousNavIndex, setEntryPoint, setNetChange as setNetChangeIndex } from "../../../../store/reducers/navSlice";
import { useRoute } from "@react-navigation/native";
import { useUser } from "../../../../hooks/useUser";
import AntDesign from "react-native-vector-icons/AntDesign";
import { assetDataManager } from "../../../../utils/AssetDataManager";
import { AssetType } from "../../../../store/actions/CompoundThunk";

const NavCurrentValue = ({
    asset,
}: {
    asset: AssetType;
}) => {
    const defaultStyles = useDefaultStyles();
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;
    const route = useRoute();
    const { level } = route.params as { level: number };
    const [index, setIndex] = useState<number | null>(null);
    const [navData, setNavData] = useState<number[]>([]);
    const [netChange, setNetChange] = useState<number>(0);
    const progress = useSelector((state: RootState) => state?.progress?.progress);
    const month = useSelector((state: RootState) => state?.progress?.current_month);
    const change = useSelector((state: RootState) => state?.navAssetReducer[asset?.id]?.netChange);
    const dispatch = useDispatch()
    const User: any = useUser()

    useEffect(() => {
        (async () => {
            if (month === 1) {
                const simulatedNAV = await assetDataManager?.get(User?.id ?? "undefined", String(level), asset?.id)
                setNavData(simulatedNAV?.data ?? []);
                dispatch(setEntryPoint({ assetId: asset.id, value: simulatedNAV?.data[0] ?? 0 }))
                dispatch({ type: "START_NAV_UPDATES", assetId: asset.id })
            }
        })()
    }, [assetDataManager, month]);

    useEffect(() => {
        if (navData.length === 0) return;
        const interval = setInterval(() => {
            setIndex((prevIndex) => {
                const currentIndex = (prevIndex ?? -1) + 1;
                if (currentIndex < navData.length) {
                    const previous = navData[prevIndex ?? 0];
                    const current = navData[currentIndex];
                    dispatch(SetCurrentNavIndex({ assetId: asset?.id, value: current }))
                    dispatch(SetPreviousNavIndex({ assetId: asset?.id, value: previous }))
                    if (previous !== undefined && current !== undefined) {
                        setNetChange(current - previous);
                        dispatch(setNetChangeIndex({ assetId: asset?.id, value: current - previous }))
                    }
                    return currentIndex;
                } else {
                    clearInterval(interval);
                    return prevIndex;
                }
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [navData, progress]);

    return (
        <ThemedView>
            <ThemedText
                style={{
                    color: change >= 0 ? "green" : "red",
                    fontSize: 20,
                    fontWeight: "bold",
                    padding: 20,
                }}
            >
                <AntDesign name={change >= 0 ? "arrowup" : "arrowdown"} size={24} color={borderColor} />
                {change?.toFixed(2)}
            </ThemedText>
        </ThemedView>
    );
};

export default NavCurrentValue;

const styles = StyleSheet.create({
    infoContainer: {
        marginHorizontal: 20,
        borderBottomWidth: 1,
        borderStyle: "dashed",
        marginBottom: 20,
        paddingBottom: 5,
    },
    infoItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 5,
    },
    label: {
        fontSize: 14,
        color: "gray",
    },
    value: {
        fontSize: 14,
        fontWeight: "bold",
    },
});
