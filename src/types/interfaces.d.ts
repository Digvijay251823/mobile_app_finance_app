export interface User {
    id: string;
    firstName?: string | null;
    lastName?: string | null;
    email: string;
    age?: number | null;
    introComplete: boolean;
    gender?: number | null;
    googleId?: string | null;
    profilePicture?: string | null;
    provider: string;
    totalExperience: number;
    streaks: number;
    lastLogin?: string | null; // `Date` in backend is usually string (ISO) in frontend
    createdAt: string;
    updatedAt: string;
    assets: UserAsset[];
    transactions: Transaction[];
    badges: Badge[];
    rank: Rank;
}

export interface Asset {
    id: string;
    assetType: number;
    name: string | null;
    interestRate: number;
    entry: number;
    amountInvested: number;
    buyPrice: number;
    sellPrice: number;
    profit: number;
    nav: number;
    available_periods: number[];
    units: number;
    balance: number;
    startDate: string | null; // assuming you send date as ISO string
    maturityDate: string | null;
    status: number;
    level?: Level | null;
    challenge?: Challenge | null;
    userAssets?: UserAsset | null;
    risk: number;
    reward: number;
    liquidity: number;
    taxation: number;
    advantages?: string | null;
    disadvantages?: string | null;
    createdAt: string;
    updatedAt: string;
}


export interface Scenario {
    id: string;
    level: Level[]; // ManyToMany relation
    name: string;
    type: string; // example: "foreign trip"
    amount_required: number;
    description: string;
    duration: number; // goal period in days/months/etc.
    emergencyPeriod: number;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
}

// interfaces/level.interface.ts

export interface LevelInterface {
    id: string;
    name: string;
    goal_amount: string;   // ₹1,00,000 instead of just 100000
    durationLabel: string;         // "6 months"
    description: string;
    assetCount: number;
    emergencyCount: number;
    createdAt: string;             // Formatted date like "13 Mar 2025"
    updatedAt: string;
}

export interface UserAssetInterface {
    id: string;
    assetId: string;
    name: string;
    assetType: string;
    interestRate: number;
    amountInvested: number;
    buyPrice: number;
    sellPrice: number;
    profit: number;
    nav: number;
    period: number;
    sequence: number;
    currentPeriod: number;
    totalInterestEarned: number;
    compoundedValue: number;
    remainingPeriods: number;
    available_periods: number[]
    units: number;
    entry: number;
    balance: number;
    startDate: number;
    maturityDate?: number;
    status: string;
    assets: AssetEntity[]; // Assuming OneToMany correctly returns array
    transactionHistory: TransactionEntity[];
    user: UserEntity;
    level: LevelEntity;
    risk: number;
    reward: number;
    liquidity: number;
    taxation: number;
    advantages: string;
    disadvantages: string;
    createdAt: Date;
    updatedAt: Date;
}


export interface UserLevelInterface {
    id: string;
    assets: UserAssetEntity[];
    level: LevelEntity;
    user: UserEntity;
    status: number; // You could map enum later here
    createdAt: Date;
    updatedAt: Date;
}

export interface TransactionInterface {
    id?: string;
    user?: UserEntity;
    scenario?: ScenarioEntity;
    asset?: UserAssetEntity;
    type?: "BUY" | "SELL" | "DIVIDEND" | "INTEREST";
    entry?: number;
    exit?: number = 0;
    profit?: number;
    rate?: number;
    currentAmount: number;
    amount?: number;
    quantity?: number;
    compoundedValue?: number;
    period?: number;
    pricePerUnit?: number;
    timestamp?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface RankInterface {
    id: number;
    name: string;
    minXp: number;
    maxXp: number | null;
    minWealth: number;
    maxWealth: number | null;
    users?: UserInterface[]; // Optional, based on use-case
    createdAt: Date;
    updatedAt: Date;
}

export interface CompetitionInterface {
    id: string;
    name: string;
    description: string;
    isActive: boolean;
    startDate: Date | null;
    endDate: Date | null;
    challenges?: ChallengeInterface[]; // optional
    createdAt: Date;
    updatedAt: Date;
}

export interface ChallengeInterface {
    id: string;
    title: string;
    description: string;
    isActive: boolean;
    deadline: Date | null;
    competition?: CompetitionInterface; // optional if nested
    assets?: AssetInterface[]; // optional if nested
    createdAt: Date;
    updatedAt: Date;
}

export interface BadgeInterface {
    id: number;
    name: string;
    description: string;
    iconUrl: string;
    points: number;
    isHidden: boolean;
    users?: UserInterface[]; // Optional — include only if needed in your use case
    createdAt: Date;
    updatedAt: Date;
}

export interface UserDTO {
    id: string;
    googleId: string;
    firstName: string;
    lastName: string;
    email: string;
    age: string;
    gender: 'MALE' | 'FEMALE' | 'OTHER';
    profilePicture: string;
    id_token: string;
    provider: string;
    introComplete: boolean;
    lastLogin: string | null;
    streaks: number;
    totalExperience: number;
    createdAt: string; // ISO timestamp
    updatedAt: string; // ISO timestamp
}
