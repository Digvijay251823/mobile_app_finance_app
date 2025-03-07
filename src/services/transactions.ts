import AsyncStorage from "@react-native-async-storage/async-storage";
import { Transaction } from "../types/types";

// storage/transactionHelpers.ts
const TRANSACTIONS_KEY = "transactions";

export const getTransactions = async () => {
    const transactions = await AsyncStorage.getItem(TRANSACTIONS_KEY);
    return transactions ? JSON.parse(transactions) : [];
};

export const addTransaction = async (transaction: Transaction) => {
    const transactions = await getTransactions();
    transactions.push(transaction);
    await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
};

export const removeTransaction = async (transactionId: string) => {
    let transactions = await getTransactions();
    transactions = transactions.filter((tx: Transaction) => tx.transactionId !== transactionId);
    await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
};
export const removeTransactions = async () => {
    await AsyncStorage.removeItem(TRANSACTIONS_KEY)
};
