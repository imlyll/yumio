// React Navigation
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import {
    RegisterScreen,
    SignUpScreen,
    VerifyCodeScreen,
    LogInScreen,
    PreferenceScreen,
    OnboardingScreen,
    SplashScreen,
    ForgotPasswordScreen,
    NewPasswordScreen,
    PasswordResetScreen,
    ProfileGuestScreen,
} from "@screens/index";

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
    return (
        <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name="ProfileGuest" component={ProfileGuestScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
            <Stack.Screen name="PasswordReset" component={PasswordResetScreen} />
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="VerifyCode" component={VerifyCodeScreen} />
            <Stack.Screen name="NewPassword" component={NewPasswordScreen} />
            <Stack.Screen name="LogIn" component={LogInScreen} />
            <Stack.Screen name="Preference" component={PreferenceScreen} />
        </Stack.Navigator>
    );
};