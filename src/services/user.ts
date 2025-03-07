import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "../types/types";

const API_URL = "http://localhost:8080/api/users"; // Replace with actual API

const UserService = {
    // ✅ Create User
    createUser: async (userData: User) => {
        try {
            const response = await fetch(`${API_URL}`, {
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
            const response = await fetch(`${API_URL}`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching users:", error);
            return [];
        }
    },

    // ✅ Get User By ID
    getUserById: async (userId: string) => {
        try {
            const response = await fetch(`${API_URL}/${userId}`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching user:", error);
            return null;
        }
    },

    // ✅ Login User
    loginUser: async (googleUser: any) => {
        try {
            const response = await fetch(`${API_URL}/login/`, {
                method: "POST",
                body: JSON.stringify({
                    googleId: googleUser.id,
                    email: googleUser.email,
                    firstName: googleUser.givenName,
                    lastName: googleUser.familyName,
                    profilePicture: googleUser.photo,
                })
            });

            const data = await response.json();
            if (data?.user?.token) {
                await AsyncStorage.setItem("userToken", data.user.token);
            }
            return data;
        } catch (error) {
            console.error("Login failed:", error);
            return null;
        }
    },

    // ✅ Update User
    updateUser: async (userId: string, updateData: User) => {
        try {
            const response = await fetch(`${API_URL}/${userId}`, {
                method: "PUT",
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
            await fetch(`${API_URL}/${userId}`, {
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
