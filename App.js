// React > React Native > Expo > Package > Screens > Components > Styles > Image

// Expo
import { StatusBar } from "expo-status-bar";

// React Navigation
import { NavigationContainer } from "@react-navigation/native";

// Navigation
import { RootNavigator } from "./navigation/RootNavigator";

// Custom Hooks
import { useCustomFonts } from "./hooks/useCustomFonts";

export default function App() {
    const { loaded, error } = useCustomFonts();

    if (!loaded && !error) return null;

    return (
        <NavigationContainer>
            <StatusBar style="auto" />
            <RootNavigator />
        </NavigationContainer>
    );
}