import AsyncStorage from "@react-native-async-storage/async-storage";
import { Badge } from "../types/types";

// storage/badgeHelpers.ts
const BADGES_KEY = "badges";

export const getBadges = async () => {
    const badges = await AsyncStorage.getItem(BADGES_KEY);
    return badges ? JSON.parse(badges) : [];
};

export const addBadge = async (badge: Badge) => {
    const badges = await getBadges();
    badges.push(badge);
    await AsyncStorage.setItem(BADGES_KEY, JSON.stringify(badges));
};