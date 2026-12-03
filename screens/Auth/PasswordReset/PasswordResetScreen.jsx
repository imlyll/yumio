// React Native
import {
    Text,
    View,
    StyleSheet,
} from "react-native";

// React Navigation
import { useRoute } from "@react-navigation/native";

// Custom Hooks
import { useNavigate } from "@hooks/useNavigate";

// Custom Components
import { CustomButton } from "@components/CustomButton/CustomButton";

// Icon
import { SuccessIcon } from "@assets/icons/SuccessIcon";

// Constants
import { colors } from "@constants/color";

export const PasswordResetScreen = () => {
    const { navigate } = useNavigate();

    return (
        <View style={styles.container}>
            <View style={styles.success}>
                <SuccessIcon />
            </View>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>All done!</Text>
                <Text style={styles.subtitle}>Your password has been reset successfully. You can now sign in with your new password.</Text>
            </View>
            <View style={{ marginTop: 82 }}>
                <CustomButton action={() => navigate("ProfileGuest")}>
                    Log in
                </CustomButton>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
        paddingHorizontal: 16,
        backgroundColor: colors.whiteColor,
    },
    success: {
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 65,
        marginTop: 142,
    },
    titleContainer: {
        alignItems: "center",
        gap: 8,
        paddingVertical: 40,
        paddingHorizontal: 26.5,
    },
    title: {
        fontSize: 24,
        color: colors.blackColor,
        fontFamily: "PlusJakartaSansBold",
        textAlign: "center",
    },
    subtitle: {
        fontSize: 12,
        color: colors.grayColor,
        fontFamily: "PlusJakartaSansRegular",
        textAlign: "center",
        lineHeight: 20,
    },
})