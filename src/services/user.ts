import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "../types/types";
import { SERVER_URL } from "../constants/Server";
import * as Keychain from 'react-native-keychain';

const UserService = {
    // ✅ Create User
    createUser: async (userData: User) => {
        try {
            const response = await fetch(`${SERVER_URL}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });
            return await response.json();
        } catch (error) {
            console.error("Error creating user:", error);
            return null;
        }
    },

    // ✅ Get All Users
    getAllUsers: async () => {
        try {
            const response = await fetch(`${SERVER_URL}`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching users:", error);
            return [];
        }
    },

    // ✅ Get User By ID
    getUserById: async (userId: string) => {
        try {
            const response = await fetch(`${SERVER_URL}/${userId}`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching user:", error);
            return null;
        }
    },

    loginUser: async (googleUser: any) => {
        try {
            const headers = new Headers()
            headers.append("Content-Type", "application/json")
            const response = await fetch(`${SERVER_URL}/api/auth/google-login`, {
                method: "POST",
                headers,
                body: JSON.stringify({ id_token: googleUser?.idToken })
            });

            const data = await response.json();
            if (data?.user?.token) {
                await AsyncStorage.setItem("isIntroComplete", "false");
            }
            return data;
        } catch (error) {
            console.log(error)
            return null;
        }
    },

    // ✅ Update User
    updateUser: async (userId: string, updateData: User) => {
        try {
            const response = await fetch(`${SERVER_URL}/api/users/update/${userId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updateData),
            });
            return await response.json();
        } catch (error) {
            console.error("Error updating user:", error);
            return null;
        }
    },

    // ✅ Delete User
    deleteUser: async (userId: string) => {
        try {
            await fetch(`${SERVER_URL}/${userId}`, {
                method: "DELETE",
            });

            return { message: "User deleted successfully" };
        } catch (error) {
            console.error("Error deleting user:", error);
            return null;
        }
    },

    // ✅ Get Token (Stored Locally)
    getToken: async () => {
        return await AsyncStorage.getItem("userToken");
    },

    // ✅ Logout User
    logout: async () => {
        await AsyncStorage.removeItem("userToken");
    },
};

export default UserService;
