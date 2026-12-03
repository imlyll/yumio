// React Native
import { View, Text, Pressable, StyleSheet } from "react-native";

// Safe Area
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Icons
import { HomeIcon } from "@assets/icons/HomeIcon";
import { SearchIcon } from "@assets/icons/SearchIcon";
import { FavouriteIcon } from "@assets/icons/FavouriteIcon";
import { ProfileIcon } from "@assets/icons/ProfileIcon";

// Constants
import { colors } from "@constants/color";

const TABS = [
    { key: "Home", label: "Home", Icon: HomeIcon },
    { key: "Search", label: "Search", Icon: SearchIcon },
    { key: "Favorite", label: "Favorite", Icon: FavouriteIcon },
    { key: "Profile", label: "Profile", Icon: ProfileIcon },
];

export const BottomTabBar = ({ activeTab, onTabPress }) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.wrapper, { paddingBottom: insets.bottom + 8 }]}>
            <View style={styles.bar}>
                {TABS.map(({ key, label, Icon }) => {
                    const isActive = activeTab === key;
                    const color = isActive ? colors.secondaryColor : colors.blackColor;

                    return (
                        <Pressable key={key} style={styles.tab} onPress={() => onTabPress?.(key)}>
                            <Icon color={color} />
                            <Text style={[styles.label, { color }]}>{label}</Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        paddingHorizontal: 16,
    },
    bar: {
        flexDirection: "row",
        backgroundColor: colors.whiteColor,
        borderRadius: 40,
        paddingVertical: 12,
        boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
    },
    tab: {
        flex: 1,
        alignItems: "center",
        gap: 4,
    },
    label: {
        fontSize: 14,
        fontFamily: "DMSansMedium",
    },
});