import LottieView from 'lottie-react-native';
import { StyleSheet, ToastAndroid, TouchableOpacity, useColorScheme, View } from 'react-native';
import {
    GoogleSignin,
    statusCodes,
} from "@react-native-google-signin/google-signin";
import { useDefaultStyles } from '../../hooks/useDefaultStyles';
import { ThemedText } from '../../components/ThemedText';
import GoogleIcon from '../../assets/Icon/GoogleIcon';
import { storeData } from '../../store/storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import UserService from '../../services/user';
import { showToast } from '../../store/reducers/ToastSlicer';

type RootStackParamList = {
    intro: undefined;
};
type IntroNavigatorProps = NativeStackNavigationProp<RootStackParamList, "intro">;

GoogleSignin.configure({
    webClientId: "350004272489-v18jr1n1k3l3grga8liu8b39fqkcpr2p.apps.googleusercontent.com", // Replace with your Web Client ID
    offlineAccess: true,
});
export default function Login() {
    const defaultColor = useDefaultStyles()
    const navigate = useNavigation<IntroNavigatorProps>()
    const signIn = async () => {
        try {
            await GoogleSignin.hasPlayServices();
            const userInfo = await GoogleSignin.signIn();
            const login = await UserService?.loginUser({ ...userInfo?.data?.user, idToken: userInfo?.data?.idToken })
            await storeData("user_info", JSON.stringify({ user: { ...login.data?.user, id_token: userInfo?.data?.idToken, googleId: userInfo?.data?.user?.id, profilePicture: userInfo?.data?.user?.photo } }))
            showToast({ message: "Authenticated Successfully", type: "success" })
            navigate.navigate("intro")
        } catch (error: any) {
            if (error.code === statusCodes.SIGN_IN_CANCELLED) {
                ToastAndroid.showWithGravity("User cancelled sign-in", 200, 100);
            } else if (error.code === statusCodes.IN_PROGRESS) {
                ToastAndroid.show("Sign-in in progress", 200);
            } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
                ToastAndroid.show("Play services not available", 200);
            } else {
                ToastAndroid.show(error, 200);
            }
        }
    };
    return (
        <View style={[styles.container, { backgroundColor: defaultColor?.container?.backgroundColor }]}>
            <View style={{ flex: 1, justifyContent: "center" }}>
                <ThemedText style={{ textAlign: "center", fontWeight: "700", fontSize: 23, fontFamily: "serif" }}>Learn Finance Through Game</ThemedText>
                <ThemedText style={{ color: defaultColor?.borderGrayDefaultField?.borderBottomColor, fontWeight: "600", textAlign: "center", marginTop: 20 }}>Play . Learn . Succeed</ThemedText>

                <LottieView
                    source={require("../../assets/Animations/RunningSquirrel.json")}
                    autoPlay
                    loop
                    style={{ width: 360, height: 400, paddingEnd: 30, }}
                />
            </View>

            <GoogleAuthButton onPress={signIn} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "white",
        padding: 12,
        borderRadius: 8,
        justifyContent: "center",
    },
    text: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        marginLeft: 10,
    },
});



const GoogleAuthButton = ({ onPress }: { onPress: () => void }) => {
    const theme = useColorScheme()
    const defaultStyles = useDefaultStyles()
    return (
        <TouchableOpacity style={[{ display: "flex", alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 15, backgroundColor: "white", borderRadius: 20, paddingVertical: 15, margin: 20, marginTop: "auto" }, defaultStyles.defaultBox]} onPress={onPress}>
            <GoogleIcon />
            <ThemedText style={{ textAlign: "center", fontWeight: 600, fontSize: 20, color: theme === "light" ? "rgb(68 64 60)" : "white", fontFamily: 'FredokaSemiBold' }}>Login With Google</ThemedText>
        </TouchableOpacity>
    );
};


