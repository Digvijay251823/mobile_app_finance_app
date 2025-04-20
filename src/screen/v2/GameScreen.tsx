import { useEffect, useMemo, useRef, useState } from "react";
import { ThemedView } from "../../components/ThemedView";
import GameHeader from "../../components/V2/Header";
import SliderScreen from "../../components/V2/Slider/Slider";
import LevelDetails from "../../components/V2/Slider/LevelDetails";
import SpendDetails from "../../components/V2/Slider/SpendDetails";
import AssetCardDetails from "../../components/V2/Slider/AssetCardDetail";
import InvestContainer from "../../components/V2/Invest/InvestContainer";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/rootReducer";
import PortfolioContainer from "../../components/V2/Invest/CardContainer";
import { pausePeriod, resumePeriod, setPeriod } from "../../store/reducers/PeriodSlice";
import { useNavigation, useRoute } from "@react-navigation/native";
import { View } from "react-native";
import { getRandomContinuousMonths } from "../../utils/DataProducer";
import { assetDataManager } from "../../utils/AssetDataManager";
import jsonData from "../../data/data.json"
import { useUser } from "../../hooks/useUser";
import { setCurrentNav, setEntryPoint, setNavData } from "../../store/reducers/navSlice";
import { useGetLevelDetailsQuery } from "../../services/api";
import { updateAsset } from "../../store/reducers/AssetSlice";
import LoadingOverlay from "../../components/loadingScreen";
import { AssetType } from "../../store/actions/CompoundThunk";
import { compoundAssetThunk } from "../../store/actions/CompoundThunk";
import { AppDispatch } from "../../store";
import { storeData } from "../../store/storage";
import ProfitLossModal from "../../components/V2/SummaryPopup";
import { SuccessScreenNavigationProp } from "../../navigation/types";
//debug SHA1 : 5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25
//prod SHA1 : 89:A3:81:83:4E:22:6B:E7:FA:D1:15:E4:3E:07:FA:56:E2:FC:5B:6D

export default function GameScreen() {
    const route = useRoute();
    const [isLoading, setIsLoading] = useState(true)
    const { level } = route.params as { level: string };
    const [introComplete, setIntroComplete] = useState(false)
    const [monthChange, setMonthChange] = useState(false)
    const dispatch = useDispatch<AppDispatch>()
    const month = useSelector((state: RootState) => state?.progress?.current_month)
    const user: any = useUser()
    const { data } = useGetLevelDetailsQuery(level)
    const [levelsDetails, setLevelDetails] = useState<any>(data)
    const assetsRef = useRef<any>({})
    const navigate = useNavigation<SuccessScreenNavigationProp>()
    const assets = useSelector((state: RootState) => state?.assets?.assets)
    useEffect(() => {
        if (data) {
            setLevelDetails(data);
            assetsRef.current = data
            const interval = setInterval(() => {
                setIsLoading(false)
            }, 5000
            )
            return () => clearTimeout(interval);
        }
    }, [data, level, introComplete]);

    useEffect(() => {
        if (!levelsDetails || levelsDetails?.assetState?.length === 0) return;
        const initializeAssets = async () => {
            const navDataDispatches = [];

            for (const asset of levelsDetails.assets || []) {
                const { assetId, assetType } = asset;

                if (assetType !== "SAVING" && assetType !== "FD") {
                    let existing = await assetDataManager.get(user?.user?.id, String(level), assetType);
                    if (!existing) {
                        const generated = getRandomContinuousMonths(
                            jsonData,
                            assetType,
                            levelsDetails?.duration ? Number(levelsDetails?.duration) : 0
                        );

                        await assetDataManager.set(user?.user?.id, String(level), assetId, generated, "paused", 0);
                        existing = {
                            data: generated,
                            createdAt: month,
                            dataKey: assetId,
                            state: "paused",
                            latestIndex: 0,
                        };
                    }
                    navDataDispatches.push(
                        setNavData({ assetId: asset.id, navData: existing?.data ?? [] }),
                        setCurrentNav({ assetId: asset.id, value: existing?.data?.[0] ?? 0 }),
                        setEntryPoint({ assetId: asset.id, value: existing?.data?.[0] ?? 0 }),
                        dispatch(updateAsset({ assetId: asset?.id, entry: existing?.data[0] ?? 0 })),
                        { type: "START_NAV_UPDATES", assetId: asset.id }
                    );
                }
            }
            navDataDispatches.forEach(dispatch);
        };
        initializeAssets();
    }, [levelsDetails]);

    function handlePauseOrClose() {
        let totalAmount = 0;
        assets?.map((item: AssetType) => {
            totalAmount += item?.balance ?? 0,
                dispatch(updateAsset({ ...item, balance: 0, amountInvested: 0, profit: 0 }))
        })
        dispatch(pausePeriod())
        dispatch(setPeriod(1))
        navigate?.goBack()
    }
    useEffect(() => {
        if (levelsDetails?.duration !== month) {
            if (introComplete) {
                setIntroComplete(false)
                dispatch(pausePeriod())
            }
            if (monthChange) {
                setMonthChange(false)
            }
        } else {
            navigate.navigate("success", {
                timeTaken: 120,
                correctAnswers: 5,
                xpEarned: 50,
            });
        }
    }, [month])

    useEffect(() => {
        if (introComplete) {
            dispatch(resumePeriod())
        }
    }, [introComplete])

    async function handleSubmit(updatedAssets: AssetType[], assetsPercentage?: Record<string, string>) {
        if (!assetsRef?.current?.assets) return;
        assetsRef.current = { ...levelsDetails, assets: updatedAssets };
        for (const asset of updatedAssets) {
            const percent = assetsPercentage?.[asset?.assetId];
            await storeData(asset?.assetId, `${percent}`);
            await dispatch(compoundAssetThunk(asset));
        }
        setIntroComplete(true);
    }

    const renderContent = useMemo(() => {
        if (levelsDetails?.assets?.length > 0 && introComplete) {
            return <PortfolioContainer masterLevel={assets} />;
        }
        return (
            <SliderScreen
                additionalScreens={[
                    <LevelDetails
                        title={levelsDetails?.name}
                        description={levelsDetails?.description}
                    />,
                    <SpendDetails />,
                    ...(levelsDetails?.assets ?? []).map((asset: any) => (
                        <AssetCardDetails key={asset?.id} assets={asset ?? {}} />
                    )),
                    <InvestContainer
                        assets={levelsDetails?.assets}
                        levelid={levelsDetails?.id}
                        period={Number(levelsDetails?.duration) ?? 0}
                        setIntroComplete={(value: boolean) => setIntroComplete(value)}
                        handleSubmit={handleSubmit}
                    />,
                ]}
            />
        );
    }, [levelsDetails, introComplete, assets, handleSubmit]);

    const totalProfit = assets
        .filter(asset => asset.profit > 0)
        .reduce((sum, asset) => sum + asset.totalInterestEarned, 0);

    const totalLoss = assets
        .filter(asset => asset.profit < 0)
        .reduce((sum, asset) => sum + asset.totalInterestEarned, 0);


    return (
        <ThemedView style={{ flex: 1, paddingTop: 40 }}>
            <View style={{ paddingHorizontal: 20 }}>
                <GameHeader level_period={levelsDetails?.duration} handlePauserOrClose={handlePauseOrClose} setNextMonth={() => setMonthChange(true)} />
            </View>
            {renderContent}
            {isLoading && <LoadingOverlay />}
            {introComplete && month !== 1 && <ProfitLossModal visible={true} onClose={() => console.log("closed")} totalProfit={String(totalProfit)} totalLoss={String(totalLoss)} assets={assets} />}
        </ThemedView>
    )
}