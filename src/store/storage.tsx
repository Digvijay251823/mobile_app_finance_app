import AsyncStorage from '@react-native-async-storage/async-storage';

// Store data in AsyncStorage
export const storeData = async (key: string, value: string) => {
    try {
        console.log(key, value)
        await AsyncStorage.setItem(key, value);
    } catch (e) {
        console.error('Failed to save data', e);
    }
};

// Retrieve data from AsyncStorage
export const getData = async (key: string) => {
    try {
        const value = await AsyncStorage.getItem(key);
        return value !== null ? JSON.parse(value) : null; // Return null if no data found
    } catch (e) {
        console.error('Failed to fetch data', e);
        return null;
    }
};

// Remove data from AsyncStorage
export const removeData = async (key: string) => {
    try {
        await AsyncStorage.removeItem(key);
    } catch (e) {
        console.error('Failed to remove data', e);
    }
};
