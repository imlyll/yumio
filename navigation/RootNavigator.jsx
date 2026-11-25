// React Navigation
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import {
    RegisterScreen,
    SignUpScreen,
    VerifyCodeScreen,
    LogInScreen,
    PreferenceScreen,
    Onboarding1Screen,
    Onboarding2Screen,
    Onboarding3Screen,
    SplashScreen,
} from "../screens";

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
    return (
        <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding1" component={Onboarding1Screen} />
            <Stack.Screen name="Onboarding2" component={Onboarding2Screen} />
            <Stack.Screen name="Onboarding3" component={Onboarding3Screen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="VerifyCode" component={VerifyCodeScreen} />
            <Stack.Screen name="LogIn" component={LogInScreen} />
            <Stack.Screen name="Preference" component={PreferenceScreen} />
        </Stack.Navigator>
    );
};