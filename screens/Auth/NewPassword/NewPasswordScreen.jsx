// React Native
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from "react-native";

// Custom hooks
import { useNavigate } from "@hooks/useNavigate";

// Custom Components
import { CustomButton } from "@components/index";

// Icons
import { VisibilityIcon } from "@assets/icons/VisibilityIcon";
import { CircleIcon } from "@assets/icons/CircleIcon";

// Components
import { colors } from "@constants/color";

export const NewPasswordScreen = () => {
    const { navigate } = useNavigate();

    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>New Password</Text>
                <Text style={styles.subtitle}>Your new password must be different from previously used passwords.</Text>
            </View>
            <View style={{ marginBottom: 4 }}>
                <View style={styles.label}>
                    <Text style={styles.labelText}>Current password</Text>
                    <Text style={styles.labelRequired}>*</Text>
                </View>
                <View style={styles.passwordBox}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="••••••••••••"
                        placeholderTextColor={colors.grayColor}
                        secureTextEntry
                    />
                    <TouchableOpacity>
                        <VisibilityIcon />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={{ marginTop: 24 }}>
                <View style={styles.label}>
                    <Text style={styles.labelText}>New password</Text>
                    <Text style={styles.labelRequired}>*</Text>
                </View>
                <View style={styles.passwordBox}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="Create a new password"
                        placeholderTextColor={colors.grayColor}
                        secureTextEntry
                    />
                    <TouchableOpacity>
                        <VisibilityIcon />
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: 8 }}>
                    <View style={styles.circles}>
                        <CircleIcon />
                        <Text style={styles.circleText}>min. 6 characters</Text>
                    </View>
                    <View style={styles.circles}>
                        <CircleIcon />
                        <Text style={styles.circleText}>1 uppercase letter</Text>
                    </View>
                    <View style={styles.circles}>
                        <CircleIcon />
                        <Text style={styles.circleText}>1 number or special character</Text>
                    </View>
                </View>
            </View>
            <View style={{ marginTop: 24 }}>
                <View style={styles.label}>
                    <Text style={styles.labelText}>Confirm Password</Text>
                    <Text style={styles.labelRequired}>*</Text>
                </View>
                <View style={styles.passwordBox}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="Repeat password"
                        placeholderTextColor={colors.grayColor}
                        secureTextEntry
                    />
                    <TouchableOpacity>
                        <VisibilityIcon />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={{ marginTop: 48 }}>
                <CustomButton action={() => navigate("PasswordReset")}>
                    Change my password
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
    titleContainer: {
        alignItems: "center",
        gap: 8,
        marginTop: 48,
        marginBottom: 40,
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
    passwordBox: {
        height: 48,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.borderColor,
        backgroundColor: colors.secondaryBackgroundColor,
        borderRadius: 8,
        paddingHorizontal: 16,
        gap: 8,
    },
    passwordInput: {
        flex: 1,
        height: "100%",
        padding: 0,
        fontFamily: "DMSansRegular",
        fontSize: 14,
        color: colors.blackColor,
    },
    circles: {
        marginTop: 8,
        flexDirection: "row",
        alignItems: "center",
    },
    circleText: {
        marginLeft: 9.17,
        color: colors.grayColor,
        fontSize: 14,
        fontFamily: "DMSansRegular",
    },
})