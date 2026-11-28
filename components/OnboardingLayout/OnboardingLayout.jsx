// React Native
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// Custom Components
import { CustomButton } from "@components/CustomButton/CustomButton";

// Icons
import { EllipseIcon } from "@components/icons/EllipseIcon";
import { EllipseActiveIcon } from "@components/icons/EllipseActiveIcon";

// Constants
import { colors } from "@constants/color";

export const OnboardingLayout = ({
    image,
    imageWidth,
    imageHeight,
    title,
    subtitle,
    activeIndex,
    total,
    onSkip,
    onContinue,
}) => {
    const dots = Array.from({ length: total }, (_, i) => i);
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onSkip}>
                    <Text style={styles.skip}>Skip</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.imageBox}>
                <Image
                    source={image}
                    style={{ width: imageWidth, height: imageHeight, maxHeight: "100%" }}
                    resizeMode="contain"
                />
            </View>
            <View style={styles.textBox}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
            <View style={styles.bottom}>
                <View style={styles.dots}>
                    {dots.map((item) =>
                        item === activeIndex
                            ? <EllipseActiveIcon key={item} />
                            : <EllipseIcon key={item} />
                    )}
                </View>
                <CustomButton action={onContinue}>Continue</CustomButton>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
        paddingBottom: 34,
        paddingHorizontal: 16,
        backgroundColor: colors.whiteColor,
    },
    header: {
        height: 48,
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
    },
    skip: {
        fontSize: 14,
        lineHeight: 18,
        color: colors.secondaryColor,
        fontFamily: "PlusJakartaSansMedium",
    },
    imageBox: {
        height: 370,
        flexShrink: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    textBox: {
        paddingVertical: 24,
        paddingHorizontal: 24,
        gap: 10,
    },
    title: {
        fontSize: 20,
        lineHeight: 24,
        textAlign: "center",
        color: colors.blackColor,
        fontFamily: "DMSansSemiBold",
    },
    subtitle: {
        fontSize: 14,
        lineHeight: 18,
        textAlign: "center",
        color: colors.grayColor,
        fontFamily: "DMSansRegular",
    },
    bottom: {
        marginTop: "auto",
        gap: 24,
        paddingBottom: 24,
    },
    dots: {
        height: 24,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
    },
});