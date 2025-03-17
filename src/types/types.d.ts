export type Transaction = {
    id: string
    assetId: string;
    amount: number;
    currentPeriod: number;
    entryPeriod?: number
    rate: number;
    entry?: number;//for arbitrage
    exit?: number;//for arbitrage
    exits?: { period: number, amount: number }[]
    profit: number;
    currentAmount: number,
    date: string;
    type: "deposit" | "withdrawal" | "investment" | "sell";
    method?: "UPI" | "Bank Transfer" | "Credit Card" | "Cash";
};

export type Asset = {
    id: string;
    assetId: string;
    assetType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID";
    amountInvested: number;
    balance?: number;
    totalInterestEarned: number;
    compoundedValue: number;
    interestRate?: number
    period: number,
    available_periods?: number[];
    previousNAV?: number,
    name?: string;
    buyPrice?: number;
    entry: number;
    sellPrice?: number;
    profit?: number;
    nav?: number;
    units?: number;
    startDate?: string;
    maturityDate?: string;
    status: "Active" | "Closed" | "Matured";
    transactionHistory: Transaction[];
    levelId: string;
    currentPeriod: number;
    risk: number,
    reward: number,
    liquidity: number,
    taxation: number,
    advantage?: string
    disadvantage?: string
};


export type Badge = {
    badgeId: string;
    name: string;
    description: string;
    dateEarned: string;
    iconUrl: string;
};

export type Achievement = {
    achievementId: string;
    title: string;
    description: string;
    dateAchieved: string;
    points: number;
};

export type UserData = {
    userId: string;
    name: string;
    age: number;
    joiningDate: string;
    currency: string;
    account: {
        totalValue: number;
        liquidCash: number;
        investments: number;
        totalProfit: number;
    };
    assets: Asset[];
    transactions: Transaction[];
    badges: Badge[];
    achievements: Achievement[];
};

export type User = {
    id: string;
    firstName?: string;
    lastName?: string;
    email: string;
    googleId?: string;
    profilePicture?: string;
    provider: string; // Default is 'google'
    totalExperience: number;
    streaks: number;
    lastLogin?: Date;
    createdAt: Date;
    updatedAt: Date;
};

export type ScenarioType = "foreign trip" | "medical emergency" | "education" | "investment" | "home purchase" | "retirement" | string;

export interface Scenario {
    id: string;
    levels: string[]; // Array of LevelEntity IDs (UUIDs)
    name: string;
    type: ScenarioType;
    amountRequired: number;
    description: string;
    duration: number; // Goal period in months/years
    emergencyPeriod: number; // Duration of emergency scenario
}

export interface Level {
    id: string;
    name: string;
    goalAmount: number;
    duration: number; // Duration in months/years
    description: string;
    assets: Asset[]; // Array of AssetEntity IDs (UUIDs)
    emergencies: Scenario[]; // Array of ScenarioEntity IDs (UUIDs)
}

export interface Transaction {
    id: string;
    userId: string; // UUID of the UserEntity
    scenarioId: string; // UUID of the ScenarioEntity
    assetId: string; // UUID of the UserAssetEntity
    type: "BUY" | "SELL" | "DIVIDEND" | "INTEREST";
    amount: number; // Decimal with precision (18,2)
    quantity: number;
    pricePerUnit: number; // Decimal with precision (18,2)
    timestamp: Date; // Default: CURRENT_TIMESTAMP
}
