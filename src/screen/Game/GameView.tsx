import { View } from "react-native";
import SavingCard from "../../components/GameCards/SavingCard";
import FDCard from "../../components/GameCards/FdCard";
import ArbitrageCard from "../../components/GameCards/ArbitrageCard";
import LiquidCard from "../../components/GameCards/liquidCard";

const assetsMaster = [
    {
        "id": "1",
        "investmentType": "SAVING",
        "interestRate": 0.29,
        "icon": "bank",
        "available_periods": 12,
        "title": "Saving Account",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 1,
        "reward": 2,
        "liquidity": 6,
        "taxation": 4
    },
    {
        "id": "2",
        "investmentType": "FD",
        "interestRate": 0.39,
        "icon": "bank",
        "available_periods": 12,
        "periods": [3, 6, 12],
        "title": "Fixed Deposit",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 2,
        "reward": 3,
        "liquidity": 4,
        "taxation": 5
    },
    {
        "id": "3",
        "investmentType": "ARBITRAGE",
        "interestRate": 0.39,
        "icon": "bank",
        "available_periods": 12,
        "periods": [3, 6, 12],
        "title": "Arbitrage Fund",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 4,
        "reward": 5,
        "liquidity": 3,
        "taxation": 3
    },
    {
        "id": "4",
        "investmentType": "LIQUID",
        "interestRate": 0.39,
        "icon": "bank",
        "available_periods": 12,
        "periods": [3, 6, 12],
        "title": "Liquid Fund",
        "buttons": [
            { "label": "Buy", "actionType": "BUY" }
        ],
        "risk": 2,
        "reward": 3,
        "liquidity": 6,
        "taxation": 2
    }
]


export default function GameView() {
    return (
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            <SavingCard
                props={{
                    id: "1",
                    investmentType: "SAVING",
                    interestRate: 0.29,
                    icon: "bank",
                    available_periods: 12,
                    title: "Saving Account",
                    buttons: [
                        { label: "Buy", actionType: "BUY", action: () => console.log("Buying...") },
                    ],
                }}
            />
            <FDCard
                props={{
                    id: "2",
                    investmentType: "FD",
                    interestRate: 0.39,
                    icon: "bank",
                    available_periods: 12,
                    periods: [3, 6, 12],
                    title: "Fixed Deposit",
                    buttons: [
                        { label: "Buy", actionType: "BUY", action: () => console.log("Buying...") },
                    ],
                }}
            />
            <ArbitrageCard
                props={{
                    id: "3",
                    investmentType: "ARBITRAGE",
                    interestRate: 0.39,
                    icon: "bank",
                    available_periods: 12,
                    periods: [3, 6, 12],
                    title: "Arbitrage Fund",
                    buttons: [
                        { label: "Buy", actionType: "BUY", action: () => console.log("Buying...") },
                    ],
                }}
            />
            <LiquidCard
                props={{
                    id: "4",
                    investmentType: "LIQUID",
                    interestRate: 0.39,
                    icon: "bank",
                    available_periods: 12,
                    periods: [3, 6, 12],
                    title: "Liquid Fund",
                    buttons: [
                        { label: "Buy", actionType: "BUY", action: () => console.log("Buying...") },
                    ],
                }}
            />
        </View>
    )
}