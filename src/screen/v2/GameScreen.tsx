import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ThemedView } from "../../components/ThemedView";
import GameHeader from "../../components/V2/Header";
import SliderScreen from "../../components/V2/Slider/Slider";
import LevelDetails from "../../components/V2/Slider/LevelDetails";
import SpendDetails from "../../components/V2/Slider/SpendDetails";
import AssetCardDetails from "../../components/V2/Slider/AssetCardDetail";
import { Asset, Transaction } from "../../types/types";
import InvestContainer from "../../components/V2/Invest/InvestContainer";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/rootReducer";
import PortfolioContainer from "../../components/V2/Invest/CardContainer";
import { pausePeriod, resumePeriod } from "../../store/reducers/PeriodSlice";
import { useRoute } from "@react-navigation/native";
import { TouchableOpacity, View } from "react-native";
import { getRandomContinuousMonths } from "../../utils/DataProducer";
import { assetDataManager } from "../../utils/AssetDataManager";
import jsonData from "../../data/data.json"
import { useUser } from "../../hooks/useUser";
import { NavState, setCurrentNav, setEntryPoint, setNavData } from "../../store/reducers/navSlice";
import { InterestCalculator } from "../../utils/InterestCalculator";
import { useGetLevelDetailsQuery } from "../../services/api";
import { addAsset, updateAsset } from "../../store/reducers/AssetSlice";
import LoadingOverlay from "../../components/loadingScreen";
import { useLatestSelector } from "../../hooks/LatestNavSelector";
import { ThemedText } from "../../components/ThemedText";

export default function GameScreen() {
    const route = useRoute();
    const [isLoading, setIsLoading] = useState(true)
    const { level } = route.params as { level: string };
    const [introComplete, setIntroComplete] = useState(false)
    const dispatch = useDispatch()
    const month = useSelector((state: RootState) => state?.progress?.current_month)
    const user: any = useUser()
    const { data } = useGetLevelDetailsQuery(level)
    const [levelsDetails, setLevelDetails] = useState<any>(data)
    const assetsRef = useRef<any>({})
    const currentNav = useLatestSelector<NavState>((state) => state.navAssetReducer)
    const assets = useSelector((state: RootState) => state?.assets?.assets)

    useEffect(() => {
        if (data) {
            setLevelDetails(data);
            assetsRef.current = data
            const interval = setInterval(() => {
                setIsLoading(false)
            }, 3000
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
                        dispatch(updateAsset({ assetId: asset?.id, entry: existing?.data[0] })),
                        { type: "START_NAV_UPDATES", assetId: asset.id }
                    );
                }
            }

            // Execute all dispatches after loop
            navDataDispatches.forEach(dispatch);
        };

        initializeAssets();
    }, [levelsDetails]);

    const handleCompound = () => {
        assets?.map((asset) => {
            if (!asset?.transactionHistory || asset?.transactionHistory?.length === 0) {
                return asset;
            }
            let updatedTransactionHistory: Transaction[] = [];
            let latestCompoundedValue = 0;
            let totalInterestEarned = asset?.totalInterestEarned ?? 0;
            let assetLevelInterest = 0;
            let assetProfit = 0;

            asset?.transactionHistory?.forEach((item) => {
                console.log(item?.assetId)
                let interest = 0;
                if (["FD", "BOND", "SAVING"].includes(asset.assetType)) {
                    const currentamount = item?.currentAmount ? item?.currentAmount : item?.amount;
                    const interestCalculator = new InterestCalculator(
                        currentamount,
                        item?.rate,
                        "STABLE"
                    );
                    interest = interestCalculator.getCompoundInterest();
                    updatedTransactionHistory.push({
                        ...item,
                        entry: 0,
                        exit: 0,
                        currentAmount: interest,
                    });
                } else {
                    const currentNAV = currentNav?.current[asset.id]?.currentNAV || 0;
                    const firstEntry = currentNav?.current[asset.id]?.entry || 0;
                    const previousNAV = asset?.previousNAV ?? 0;
                    const entryPrice = month === 1 ? firstEntry : item?.entry || previousNAV;
                    const exitPrice = item?.exit || currentNAV;
                    console.log(currentNav)
                    console.log(currentNAV)
                    console.log(firstEntry)
                    if (currentNAV === 0 || firstEntry === 0) return;
                    const currentamount = item?.currentAmount ? item?.currentAmount : item?.amount;
                    const interestCalculator = new InterestCalculator(
                        currentamount,
                        currentNAV,
                        "LIQUID",
                        entryPrice,
                        exitPrice
                    );
                    interest = interestCalculator.getCompoundInterest();
                    updatedTransactionHistory.push({
                        ...item,
                        entry: entryPrice,
                        exit: exitPrice,
                        currentAmount: interest,
                    });
                }
                const profit = interest - (asset.amountInvested ?? 0);
                totalInterestEarned += profit;
                assetLevelInterest += interest;
                assetProfit += profit;
                latestCompoundedValue = interest;
            });

            dispatch(updateAsset({
                ...asset,
                compoundedValue: latestCompoundedValue,
                profit: assetProfit,
                totalInterestEarned,
                balance: latestCompoundedValue,
                transactionHistory: updatedTransactionHistory,
            }))
            return {
                ...asset,
                compoundedValue: latestCompoundedValue,
                profit: assetProfit,
                totalInterestEarned,
                balance: latestCompoundedValue,
                transactionHistory: updatedTransactionHistory,
            };
        })
    };

    useEffect(() => {
        if (introComplete) {
            dispatch(resumePeriod())
            if (month > 1) {
                handleCompound()
            }
        }
    }, [introComplete])

    function handleSubmit(updatedAssets: Asset[]) {
        if (!assetsRef?.current?.assets) return;
        assetsRef.current = { ...levelsDetails, assets: updatedAssets }
        updatedAssets?.forEach((item) => dispatch(addAsset(item)))
        setLevelDetails((prev: any) => ({ ...prev, assets: updatedAssets }))
        setIntroComplete(true)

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
    return (
        <ThemedView style={{ flex: 1, paddingTop: 40 }}>
            <View style={{ paddingHorizontal: 20 }}>
                <GameHeader />
            </View>
            {renderContent}
            {isLoading && <LoadingOverlay />}
            <TouchableOpacity onPress={handleCompound}><ThemedText>something </ThemedText></TouchableOpacity>
        </ThemedView>
    )
}