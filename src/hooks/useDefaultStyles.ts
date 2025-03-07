import { StyleSheet } from 'react-native';
import { useThemeColor } from './useThemeColor';

export const useDefaultStyles = () => {
  const faintIconsColor = useThemeColor({ dark: "rgb(64 64 64)", light: "rgb(212 212 212)" }, "icon");
  const backgroundColor = useThemeColor({}, 'background');
  const primaryColor = useThemeColor({}, "background");
  const textPrimaryColor = useThemeColor({}, "background");
  const borderGrayDefaultField = useThemeColor({}, "defaultGrayBorder");
  const gameShadow = useThemeColor({ dark: "#b74015", light: "#fdce9b" }, "background");
  const header = useThemeColor({ dark: "", light: "" }, "text");
  const headerBackground = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background");
  const cardBackground = useThemeColor({ dark: "rgb(39 39 42)", light: "" }, "background");
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor,
      padding: 16,
    },
    header: {
      fontSize: 40,
      fontWeight: '700',
      color: textPrimaryColor,
    },
    pillButton: {
      padding: 10,
      height: 60,
      borderRadius: 40,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: primaryColor,
    },
    textLink: {
      color: primaryColor,
      fontSize: 18,
      fontWeight: '500',
    },
    descriptionText: {
      fontSize: 18,
      marginTop: 20,
      color: primaryColor,
    },
    buttonText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '500',
    },
    pillButtonSmall: {
      paddingHorizontal: 20,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: primaryColor,
    },
    buttonTextSmall: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '500',
    },
    sectionHeader: {
      fontSize: 20,
      fontWeight: 'bold',
      margin: 20,
      marginBottom: 10,
      color: textPrimaryColor,
    },
    block: {
      marginHorizontal: 20,
      padding: 14,
      backgroundColor: '#fff',
      borderRadius: 16,
      gap: 20,
    },
    defaultBox: {
      borderRadius: 10,
      borderTopWidth: 1,
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderBottomWidth: 4,
      backgroundColor: cardBackground,
      borderColor: borderGrayDefaultField,
    },
    borderGrayDefaultField: {
      borderTopColor: borderGrayDefaultField,
      borderStartColor: borderGrayDefaultField,
      borderEndColor: borderGrayDefaultField,
      borderBottomColor: borderGrayDefaultField,
      borderBottomWidth: 5,
    },
    faintIconsColor: {
      color: faintIconsColor
    },
    gameShadowColor: {
      backgroundColor: gameShadow,
      color: gameShadow
    }
  })
};
