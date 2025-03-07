import AsyncStorage from "@react-native-async-storage/async-storage";
import { Achievement } from "../types/types";

// storage/achievementHelpers.ts
const ACHIEVEMENTS_KEY = "achievements";

export const getAchievements = async () => {
    const achievements = await AsyncStorage.getItem(ACHIEVEMENTS_KEY);
    return achievements ? JSON.parse(achievements) : [];
};

export const addAchievement = async (achievement: Achievement) => {
    const achievements = await getAchievements();
    achievements.push(achievement);
    await AsyncStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
};