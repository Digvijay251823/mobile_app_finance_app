import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from "react-native";
import { ThemedText } from "../../components/ThemedText";
import { Controller, useForm } from "react-hook-form";
import * as Yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import React, { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { getData, storeData } from "../../store/storage";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { ThemedView } from "../../components/ThemedView";
import { useThemeColor } from "../../hooks/useThemeColor";
import UserService from "../../services/user";


const schema = Yup.object().shape({
    firstname: Yup.string().required("Required"),
    lastname: Yup.string().required("Required"),
    age: Yup.string().required("Age is required"),
    gender: Yup.string().required("Gender is required"),
});
const BasicInfo = ({ goToNextScreen }: { goToNextScreen?: () => void }) => {
    const [userDetails, setUserDetails] = useState<any>({})
    const [isLoading, setIsLoading] = useState(false)
    const backgroundSelector = useThemeColor({ light: "rgb(254 215 170)", dark: "rgb(234 88 12)" }, "background")
    const { control, handleSubmit, formState: { errors }, reset, getValues } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            firstname: userDetails?.givenName ? userDetails?.givenName : "",
            lastname: userDetails?.familyName ? userDetails?.familyName : "",
        },
    });

    useEffect(() => {
        (async () => {
            const user = await getData("user_info");
            if (user?.data?.user) {
                reset({
                    firstname: user?.data?.user?.givenName || "",
                    lastname: user?.data?.user?.familyName || "",
                    age: user?.data?.user?.age || "",
                    gender: user?.data?.user?.gender || "",
                });
                setUserDetails({
                    firstname: user?.data?.user?.givenName || "",
                    lastname: user?.data?.user?.familyName || "",
                    age: user?.data?.user?.age || "",
                    gender: user?.data?.user?.gender || "",
                })
            }
        })();
    }, [reset]);  // Ensure reset is in dependency array
    const theme = useColorScheme()
    const defaultBorder = useDefaultStyles()
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")

    async function submitHandler(formData: any) {
        try {
            setIsLoading(true);
            const data = { ...formData, introComplete: true };
            await storeData("user_info", JSON.stringify(data));
            await UserService?.updateUser(userDetails?.id, data);
            console.log(data)
            goToNextScreen?.();
        } catch (error) {
            console.error("Submission Error:", error);
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <ThemedView style={{ flex: 1, backgroundColor: background }}>
            <ScrollView >
                <View style={{ paddingVertical: 20 }}>
                    <ThemedText style={{ fontSize: 20, fontWeight: "bold" }}>Basic Info</ThemedText>
                    <ThemedText style={{ color: "gray" }}>Please enter your information below</ThemedText>
                </View>
                <View style={{ gap: 15 }}>
                    <View>
                        <ThemedText style={Formstyles.headerText}>Enter Name</ThemedText>
                        <View style={{
                            width: '100%',
                            paddingHorizontal: 2,
                            gap: 20
                        }}>
                            <Controller
                                control={control}
                                name="firstname"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <TextInput
                                        style={[Formstyles.input, { color: theme === "light" ? "rgb(41 37 36)" : "white" }, defaultBorder.borderGrayDefaultField]}
                                        placeholder="Enter First Name"
                                        defaultValue={userDetails?.givenName}
                                        onChangeText={onChange}
                                        onBlur={onBlur}
                                        value={value}
                                        placeholderTextColor={"gray"}
                                    />
                                )}
                            />
                            {errors.firstname && <ThemedText style={Formstyles.errorText}>{errors.firstname.message}</ThemedText>}

                            <Controller
                                control={control}
                                name="lastname"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <TextInput
                                        style={[Formstyles.input, { color: theme === "light" ? "rgb(41 37 36)" : "white" }, defaultBorder.borderGrayDefaultField]}
                                        placeholder="Enter Last Name"
                                        onChangeText={onChange}
                                        defaultValue={userDetails?.familyName}
                                        onBlur={onBlur}
                                        value={value}
                                        placeholderTextColor={"gray"}
                                    />
                                )}
                            />
                            {errors.lastname && <ThemedText style={Formstyles.errorText}>{errors.lastname.message}</ThemedText>}

                        </View>
                    </View>
                    <View>
                        <ThemedText style={Formstyles.headerText}>Enter Age</ThemedText>
                        <Controller
                            control={control}
                            name="age"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    keyboardType="number-pad"
                                    style={[Formstyles.input, { color: theme === "light" ? "rgb(41 37 36)" : "white" }, defaultBorder.borderGrayDefaultField]}
                                    placeholder="Enter your age Ex.25"
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    value={value}
                                    placeholderTextColor={"gray"}
                                />
                            )}
                        />
                        {errors.age && <ThemedText style={Formstyles.errorText}>{errors.age.message}</ThemedText>}
                    </View>
                    <View>
                        <ThemedText style={Formstyles.headerText}>Select Gender</ThemedText>
                        <Controller
                            control={control}
                            name="gender"
                            render={({ field: { onChange, value } }) => (
                                <View style={{ gap: 15 }}>
                                    {["FEMALE", "MALE", "OTHERS"].map((gender) => (
                                        <TouchableOpacity
                                            key={gender}
                                            onPress={() => onChange(gender)}
                                            style={[
                                                Formstyles.genderOption,
                                                defaultBorder.borderGrayDefaultField,
                                                value === gender && { backgroundColor: backgroundSelector }, // Apply color if selected
                                            ]}
                                        >
                                            <ThemedText style={{
                                                fontSize: 15,
                                                fontFamily: "FredokaSemiBold",
                                                fontWeight: "600",
                                            }}>
                                                {gender}
                                            </ThemedText>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        />

                        {errors.gender && <ThemedText style={Formstyles.errorText}>{errors.gender.message}</ThemedText>}
                    </View>
                </View>
            </ScrollView>
            <TouchableOpacity
                style={[Formstyles.ContinueButton, isLoading && { opacity: 0.5 }]} // Reduce opacity when loading
                onPress={handleSubmit(submitHandler)}
                disabled={isLoading} // Disable button when loading
            >
                {isLoading ? (
                    <ActivityIndicator color="white" size="small" />
                ) : (
                    <Text style={Formstyles.continueText}>Continue</Text>
                )}
            </TouchableOpacity>
        </ThemedView>
    )
}


const Formstyles = StyleSheet.create({
    container: {
        gap: 50,
        width: '100%',
        paddingHorizontal: 2,
    },
    input: {
        borderWidth: 1,
        borderColor: "rgb(168 162 158)",
        borderRadius: 15,
        padding: 10,
        paddingVertical: 15,
        borderStartWidth: 5,
        borderEndWidth: 5,
        fontSize: 15,
        fontFamily: "FredokaSemiBold",
        color: "rgb(41 37 36)",
        fontWeight: "600",
    },
    errorText: {
        color: "red",
        marginBottom: 10,
    },
    genderContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        flexWrap: "wrap", // Allows wrapping if needed
    },
    genderOption: {
        borderWidth: 1,
        borderRadius: 15,
        padding: 13,
        borderStartWidth: 1,
        borderEndWidth: 1,
        fontSize: 15,
        fontFamily: "FredokaSemiBold",
    },
    headerText: {
        fontSize: 17,
        padding: 5,
        fontFamily: "FredokaSemiBold",
    },
    ContinueButton: {
        backgroundColor: "rgb(234 88 12)",
        padding: 15,
        borderRadius: 20,
        elevation: 5,
        alignItems: "center",
        marginTop: 20,
    },
    continueText: {
        fontFamily: "FredokaSemiBold",
        textAlign: "center",
        fontSize: 20,
        color: "white",
    },
});
export default BasicInfo