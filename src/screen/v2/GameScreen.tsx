import { useEffect, useState } from "react";
import { ThemedView } from "../../components/ThemedView";
import GameHeader from "../../components/V2/Header";
import SliderScreen from "../../components/V2/Slider/Slider";
import MyCarousel from "../../components/V2/Slider/Carousel";
import LevelDetails from "../../components/V2/Slider/LevelDetails";
import SpendDetails from "../../components/V2/Slider/SpendDetails";
import AssetCardDetails from "../../components/V2/Slider/AssetCardDetail";
import { Asset } from "../../types/types";
import InvestContainer from "../../components/V2/Invest/InvestContainer";
import { ThemedText } from "../../components/ThemedText";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { calculateInvestmentPercentage } from "../../utils/PercentCalculator";
import { updateBalances } from "../../store/AccountSlice";
import PortfolioContainer from "../../components/V2/Invest/CardContainer";

const assetsMaster: Asset[] = [
    {
        "assetId": "1",
        assetType: "SAVING",
        "period": 12,
        "interestRate": 0.29,
        "name": "Saving Account",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 1,
        "reward": 2,
        "liquidity": 6,
        "taxation": 4
    },
    {
        "assetId": "2",
        assetType: "FD",
        "interestRate": 0.39,
        "period": 12,
        "available_periods": [3, 6, 12],
        "name": "Fixed Deposit",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 2,
        "reward": 3,
        "liquidity": 4,
        "taxation": 5
    },
    {
        "assetId": "3",
        assetType: "ARBITRAGE",
        "interestRate": 0.39,
        "period": 12,
        "name": "Arbitrage Fund",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 4,
        "reward": 5,
        "liquidity": 3,
        "taxation": 3
    },
    {
        "assetId": "4",
        assetType: "LIQUID",
        "interestRate": 0.39,
        "period": 12,
        "name": "Liquid Fund",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 2,
        "reward": 3,
        "liquidity": 6,
        "taxation": 2
    }
]

const level = {
    "id": "1",
    "assetId": "1",
    "name": "Emergancy Corpus",
    "goal_amount": "5000",
    "duration": "3 months",
    "description": "Start your savings journey by setting aside a small emergency fund.",
    "assets": assetsMaster,
    "emergencies": [{ "assetId": "1", "name": "Unexpected Medical Expense" }]
}


export default function GameScreen() {
    const accountValue = useSelector((state: RootState) => state.account.currentAccountValue)

    const [introComplete, setIntroComplete] = useState(false)
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(updateBalances({ currentAccountValue: 30000, totalNetWorth: 0 }))
    }, [])
    return (
        <ThemedView style={{ flex: 1, paddingTop: 40, paddingHorizontal: 20 }}>
            <GameHeader />
            {introComplete ? <><PortfolioContainer /></> : <SliderScreen additionalScreens={[
                <LevelDetails title={level?.name} description={level?.description} animations={level?.emergencies[0].name} />,
                <SpendDetails />,
                ...level.assets?.map(asset => <AssetCardDetails key={asset.assetId} assets={[asset]} />), // Mapping over assets and passing them as separate components
                <InvestContainer assets={level?.assets} levelid={level?.id} period={Number(level?.duration)} setIntroComplete={(value: boolean) => setIntroComplete(value)} />
            ]} />}
        </ThemedView>
    )
}