// React
import { useEffect, useState } from "react";

// React Native
import { Animated, Easing, StyleSheet, View } from "react-native";

// SVG
import Svg, { Path } from "react-native-svg";

// React Navigation
import { useNavigation } from "@react-navigation/native";

// Constants
import { colors } from "../../constants/color";
import { logoPaths } from "../../constants/logoPaths";

export const SplashScreen = () => {
    const navigation = useNavigation();

    const [values] = useState(() =>
        logoPaths.map(() => new Animated.Value(0))
    );

    useEffect(() => {
        const animation = Animated.sequence([
            Animated.stagger(
                120,
                values.map((value) =>
                    Animated.timing(value, {
                        toValue: 1,
                        duration: 500,
                        easing: Easing.out(Easing.back(1.7)),
                        useNativeDriver: true,
                    })
                )
            ),
            Animated.delay(700),
        ]);

        animation.start(({ finished }) => {
            if (finished) navigation.replace("Onboarding1");
        });

        return () => animation.stop();
    }, [navigation, values]);

    return (
        <View style={styles.container}>
            <View style={styles.logo}>
                {logoPaths.map((item, index) => (
                    <Animated.View
                        key={item.name}
                        style={[
                            StyleSheet.absoluteFill,
                            {
                                opacity: values[index].interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [0, 1],
                                    extrapolate: "clamp",
                                }),
                                transform: [
                                    {
                                        translateY: values[index].interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [30, 0],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    >
                        <Svg width="100%" height="100%" viewBox="0 0 96 32" fill="none">
                            <Path d={item.d} fill={item.fill} />
                        </Svg>
                    </Animated.View>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.whiteColor,
    },
    logo: {
        width: 192,
        height: 64,
    },
});