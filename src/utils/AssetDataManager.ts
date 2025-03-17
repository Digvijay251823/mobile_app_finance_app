import AsyncStorage from '@react-native-async-storage/async-storage';

type AssetDataState = 'paused' | 'completed';

interface AssetDataPayload {
    createdAt: number;
    dataKey: string;
    data: number[];
    state: AssetDataState;
    latestIndex: number | null;
    ttl?: number | null;
}

export const assetDataManager = {
    set: async (
        userId: string,
        levelId: string,
        assetId: string,
        dataArray: number[],
        state: AssetDataState = 'completed',
        latestIndex: number | null = null,
        ttlInMs?: number
    ) => {
        const key = `asset_data_${userId}_${levelId}_${assetId}`;
        const payload: AssetDataPayload = {
            createdAt: Date.now(),
            dataKey: key,
            data: dataArray,
            state,
            latestIndex,
            ttl: ttlInMs ? Date.now() + ttlInMs : null,
        };
        await AsyncStorage.setItem(key, JSON.stringify(payload));
    },

    get: async (userId: string, levelId: string, assetId: string): Promise<AssetDataPayload | null> => {
        const key = `asset_data_${userId}_${levelId}_${assetId}`;
        const raw = await AsyncStorage.getItem(key);
        console.log("KEY used:", key);
        if (!raw) return null;
        const parsed: AssetDataPayload = JSON.parse(raw);
        if (parsed.ttl && Date.now() > parsed.ttl) {
            await AsyncStorage.removeItem(key);
            return null; // Expired
        }
        return parsed;

    },

    updateState: async (
        userId: string,
        levelId: string,
        assetId: string,
        state: AssetDataState,
        latestIndex: number | null
    ) => {
        const key = `asset_data_${userId}_${levelId}_${assetId}`;

        const raw = await AsyncStorage.getItem(key);
        if (!raw) return;
        const parsed: AssetDataPayload = JSON.parse(raw);

        parsed.state = state;
        parsed.latestIndex = latestIndex;

        // Mark completed if reached end
        if (state === 'paused' && latestIndex !== null && parsed.data.length > 0 && latestIndex >= parsed.data.length - 1) {
            parsed.state = 'completed';
        }

        await AsyncStorage.setItem(key, JSON.stringify(parsed));
    },

    getAllDataForLevel: async (userId: string, levelId: string): Promise<Record<string, AssetDataPayload>> => {
        const allKeys = await AsyncStorage.getAllKeys();
        const matchingKeys = allKeys.filter((key) => key.startsWith(`asset_data_${userId}_${levelId}_`));
        const entries: Record<string, AssetDataPayload> = {};

        const keyValuePairs = await AsyncStorage.multiGet(matchingKeys);
        for (const [key, value] of keyValuePairs) {
            if (!value) continue;
            const parsed: AssetDataPayload = JSON.parse(value);
            if (parsed.ttl && Date.now() > parsed.ttl) {
                await AsyncStorage.removeItem(key);
                continue;
            }
            entries[key] = parsed;
        }
        return entries;
    },

    remove: async (userId: string, levelId: string, assetId: string) => {
        const key = `asset_data_${userId}_${levelId}_${assetId}`;
        await AsyncStorage.removeItem(key);
    },
};
