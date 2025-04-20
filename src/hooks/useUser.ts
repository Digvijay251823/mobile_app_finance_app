import { useEffect, useState, useCallback } from 'react';
import { User } from '../types/interfaces';
import { getData } from '../store/storage';
import * as Keychain from "react-native-keychain";

export const useUser = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const loadUser = async () => {
        try {
            // const stored = await getData('user_info');
            const keychain = await Keychain.getGenericPassword()
            if (keychain) {
                const parsed: User = JSON.parse(keychain?.password);
                setUser(parsed);
            }
        } catch (err) {
            console.error('Failed to load user:', err);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        loadUser();
    }, []);

    return { user, loading, refreshUser: loadUser };
};
