// React
import { useState } from "react";

// React native
import {
    Text,
    View,
    StyleSheet,
    ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// React Navigation
import { useRoute } from "@react-navigation/native";

// Custom Hooks
import { useNavigate } from "@hooks/useNavigate";

// Custom Components
import { CustomButton } from "@components/CustomButton/CustomButton";
import { BottomTabBar } from "@components/index";

// Constants
import { colors } from "@constants/color";

// Icons
import { ArrowRightIcon } from "@assets/icons/ArrowRightIcon";
import { ProfilePlusIcon } from "@assets/icons/ProfilePlusIcon";
import { StarIcon } from "@assets/icons/StarIcon";
import { AccountCircleIcon } from "@assets/icons/AccountCircleIcon";
import { FollowersIcon } from "@assets/icons/FollowersIcon";
import { SettingsIcon } from "@assets/icons/SettingsIcon";
import { LanguageIcon } from "@assets/icons/LanguageIcon";
import { SupportIcon } from "@assets/icons/SupportIcon";
import { ExitIcon } from "@assets/icons/ExitIcon";

export const ProfileGuestScreen = () => {
    const [activeTab, setActiveTab] = useState("Profile");
    const insets = useSafeAreaInsets();
    return (
        <View style={{ flex: 1 }}>
            <ScrollView
                style={{ flex: 1, backgroundColor: colors.whiteColor }}
                contentContainerStyle={[styles.container, { paddingBottom: 100 + insets.bottom }]}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Your Profile</Text>
                    <Text style={styles.subtitle}>Find your rewards and manage your account by logging in or signing up</Text>
                </View>
                <View style={{ marginTop: 12 }}>
                    <CustomButton>
                        Log in or sign up
                    </CustomButton>
                </View>
                <View style={styles.rows}>
                    <View style={styles.rowss}>
                        <Text style={styles.rowsText}>Rewards</Text>
                        <View style={styles.rowsBox}>
                            <View style={styles.rowsBoxText}>
                                <View style={styles.rowsLeft}>
                                    <ProfilePlusIcon />
                                    <Text style={styles.rowsLeftText}>Refer a friend</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                        </View>
                    </View>
                    <View style={styles.rowss}>
                        <Text style={[styles.rowsText, styles.sectionSpacing]}>Your activity</Text>
                        <View style={styles.rowsBox}>
                            <View style={styles.rowsBoxText}>
                                <View style={styles.rowsLeft}>
                                    <StarIcon />
                                    <Text style={styles.rowsLeftText}>Reviews</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                        </View>
                    </View>
                    <View style={styles.rowss}>
                        <Text style={[styles.rowsText, styles.sectionSpacing]}>About you</Text>
                        <View style={styles.listBox}>
                            <View style={styles.aboutYouBox}>
                                <View style={styles.rowsLeft}>
                                    <AccountCircleIcon />
                                    <Text style={styles.rowsLeftText}>Personal details</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                            <View style={styles.aboutYouBox}>
                                <View style={styles.rowsLeft}>
                                    <FollowersIcon />
                                    <Text style={styles.rowsLeftText}>Manage followers</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                            <View style={styles.aboutYouBox}>
                                <View style={styles.rowsLeft}>
                                    <SettingsIcon />
                                    <Text style={styles.rowsLeftText}>Settings</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                            <View style={styles.aboutYouBox}>
                                <View style={styles.rowsLeft}>
                                    <LanguageIcon />
                                    <Text style={styles.rowsLeftText}>Language</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                        </View>
                    </View>
                    <View style={styles.rowss}>
                        <Text style={[styles.rowsText, styles.sectionSpacing]}>Help center</Text>
                        <View style={styles.listBox}>
                            <View style={styles.aboutYouBox}>
                                <View style={styles.rowsLeft}>
                                    <SupportIcon />
                                    <Text style={styles.rowsLeftText}>Get support</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                            <View style={styles.aboutYouBox}>
                                <View style={styles.rowsLeft}>
                                    <ExitIcon />
                                    <Text style={{ color: colors.dangerColor, fontSize: 14, fontWeight: 400, fontFamily: "DMSansRegular" }}>Log out</Text>
                                </View>
                                <ArrowRightIcon />
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <BottomTabBar activeTab={activeTab} onTabPress={setActiveTab} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 40,
        paddingHorizontal: 16,
        backgroundColor: colors.whiteColor,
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
    rows: {
        paddingTop: 24,
    },
    rowss: {
        gap: 8,
    },
    sectionSpacing: {
        paddingTop: 24,
    },
    rowsText: {
        fontSize: 14,
        fontWeight: 400,
        fontFamily: "DMSansRegular",
        color: colors.grayColor,
    },
    rowsBox: {
        height: 72,
        padding: 12,
        borderWidth: 1,
        borderColor: colors.borderColor,
        borderRadius: 12,
        justifyContent: "center",
    },
    rowsBoxText: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    rowsLeft: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
    },
    rowsLeftText: {
        fontSize: 14,
        fontWeight: 400,
        fontFamily: "DMSansRegular",
    },
    listBox: {
        padding: 12,
        borderWidth: 1,
        borderColor: colors.borderColor,
        borderRadius: 12,
        gap: 2,
    },
    aboutYouBox: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
    },
})