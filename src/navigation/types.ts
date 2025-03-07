import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

// ✅ Define the Bottom Tab Navigation Params
export type BottomTabParamList = {
    Home: undefined;
    Profile: undefined;
    Leaderboard: undefined;
    Analytics: undefined;
    Notifications: undefined;
};

// ✅ Define the Root Stack Navigation Params
export type RootStackParamList = {
    Home: undefined;
    intro?: undefined;
    game?: undefined;
    play?: undefined;
    MainTabs: { screen?: keyof BottomTabParamList }; // ✅ Allow navigation to specific tab
    success: { timeTaken: number; correctAnswers: number; xpEarned: number };
    TabNavigator: undefined;
};

// ✅ Stack Navigation Props
export type MainStackNavigationProp = NativeStackNavigationProp<RootStackParamList, "MainTabs">;

// ✅ Bottom Tab Navigation Props
export type BottomTabNavigationPropType = BottomTabNavigationProp<BottomTabParamList>;

// ✅ Success Screen Navigation and Route Types
export type SuccessScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    "success"
>;

export type SuccessScreenRouteProp = RouteProp<RootStackParamList, "success">;
