// React
import { useRef, useState } from "react";

// React Native
import {
    Text,
    View,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from "react-native"

// React Navigation
import { useRoute } from "@react-navigation/native";

// Custom Hooks
import { useNavigate } from "@hooks/useNavigate";

// Custom Components
import { CustomButton } from "@components/CustomButton/CustomButton";

// Icon
import { ArrowBackIcon } from "@assets/icons/ArrowBackIcon";

// Constants
import { colors } from "@constants/color";

export const VerifyCodeScreen = () => {
    const { navigate, goBack } = useNavigate();
    const route = useRoute();
    const type = route.params?.type;

    const COUNT = 4;
    const refs = [...new Array(COUNT)].map(() => useRef());
    const [states, setStates] = useState(Object.assign({}, [...new Array(COUNT)]));
    const [focusedIndex, setFocusedIndex] = useState(0);

    const handleText = (text, i) => {
        if (text === "") {
            setStates({ ...states, [i]: "" });
            if (i > 0) refs[i - 1].current.focus();
            return:
        }

        if (!["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].includes(text)) {
            setStates({ ...states, [i]: "" });
        } else {
            setStates({ ...states, [i]: text });
            if (i < COUNT - 1) {
                refs[i + 1].current.focus();
            } else {
                refs[i].current.blur();
            }
        }
    };

    const handleKeyPress = (e, i) => {
        if (e.nativeEvent.key === "Backspace" && !states[i] && i > 0) {
            setStates({ ...states, [i - 1]: "" });
            refs[i - 1].current.focus();
        }
    };

    const handleVerify = () => {
        if (type === "forgot") {
            navigate("NewPassword");
        } else {
            navigate("LogIn");
        }
    };

    const getBorderColor = (i) => {
        if (focusedIndex === i) return colors.dangerColor;
        if (states[i]) return colors.secondaryColor;
        return colors.borderColor;
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => goBack()}>
                    <ArrowBackIcon />
                </TouchableOpacity>
            </View>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>Verify Code</Text>
                <Text style={styles.subtitle}>Please enter the code we just sent to email example@gmail.com</Text>
            </View>
            <View style={styles.otpRow}>
                {[...new Array(COUNT)].map((_, i) => (
                    <TextInput
                        key={i}
                        ref={refs[i]}
                        value={states[i]}
                        onChangeText={(text) => handleText(text, i)}
                        onFocus={() => setFocusedIndex(i)}
                        keyboardType="number-pad"
                        maxLength={1}
                        placeholder="-"
                        placeholderTextColor={colors.grayColor}
                        onBlur={() => setFocusedIndex(null)}
                        onKeyPress={(e) => handleKeyPress(e, i)}
                        style={[styles.otpBox, { borderColor: getBorderColor(i) }]}
                    />
                ))}
            </View>
            <View style={styles.otpText}>
                <Text style={styles.otpTitle}>Don’t receive OTP?</Text>
                <Text style={styles.otpSubtitle}>Resend code</Text>
            </View>
            <View>
                <CustomButton action={handleVerify}>
                    Verify
                </CustomButton>
            </View>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
        paddingHorizontal: 16,
        backgroundColor: colors.whiteColor,
    },
    header: {
        paddingVertical: 12,
        justifyContent: "flex-start",
    },
    titleContainer: {
        alignItems: "center",
        gap: 8,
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
    otpRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 40,
        gap: 10
    },
    otpBox: {
        width: 48,
        height: 48,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: colors.borderColor,
        textAlign: "center",
        fontSize: 16,
        fontFamily: "DMSansMedium",
        color: colors.blackColor,
    },
    otpText: {
        paddingTop: 24,
        paddingBottom: 358,
        justifyContent: "center",
        alignItems: "center",
    },
    otpTitle: {
        fontSize: 12,
        fontFamily: "PlusJakartaSansRegular",
        paddingBottom: 8,
        color: colors.grayColor,
    },
    otpSubtitle: {
        fontSize: 12,
        fontFamily: "PlusJakartaSansBold",
        color: colors.grayColor,
        borderBottomWidth: 0.6,
        borderBottomColor: colors.grayColor,
    },
    otpBoxFocused: {
        borderColor: colors.blackColor
    }
})