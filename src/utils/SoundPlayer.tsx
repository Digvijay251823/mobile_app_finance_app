import Sound from "react-native-sound"
export const sound = new Sound(require("../assets/Sound/CoinDroppedSound.mp3"), Sound.MAIN_BUNDLE, (error) => {
    if (error) {
        console.log("Error loading sound:", error);
    }
});
