// React
import { useState } from "react";

// React Native
import {
    Text,
    View,
    StyleSheet,
    TextInput,
} from "react-native"

// Custom Hooks
import { useNavigate } from "@hooks/useNavigate";

// Custom Components
import { CustomButton } from "@components/CustomButton/CustomButton";

// Constants
import { colors } from "@constants/color";

export const ForgotPasswordScreen = () => {
    const { navigate, goBack } = useNavigate();
    
    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>Reset your password</Text>
                <Text style={styles.subtitle}>Enter your email address and we'll send you a verification code.</Text>
            </View>
            <View style={{ marginTop: 40 }}>
                <View style={styles.label}>
                    <Text style={styles.labelText}>Email</Text>
                    <Text style={styles.labelRequired}>*</Text>
                </View>
                <View>
                    <TextInput style={styles.input} placeholder="example@gmail.com" />
                </View>
            </View>
            <View style={{ marginTop: 48 }}>
                <CustomButton styles={{ marginBottom: 24 }} action={() => navigate("VerifyCode", { type: "forgot" })}>Send code</CustomButton>
                <Text style={{ textAlign: "center", fontSize: 16, color: colors.grayColor, fontFamily: "DMSansMedium" }}>Remembered it? <Text style={{ color: colors.blackColor, fontFamily: "DMSansSemiBold" }}>Log in</Text></Text>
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
    titleContainer: {
        alignItems: "center",
        gap: 8,
        marginTop: 48,
        paddingVertical: 24,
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
    label: {
        flexDirection: "row",
        gap: 4,
        marginBottom: 8,
    },
    labelText: {
        color: colors.grayColor,
        fontFamily: "DMSansRegular",
    },
    labelRequired: {
        color: colors.dangerColor,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.borderColor,
        backgroundColor: colors.secondaryBackgroundColor,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 16,
        height: 48,
        fontFamily: "DMSansRegular",
    },
})