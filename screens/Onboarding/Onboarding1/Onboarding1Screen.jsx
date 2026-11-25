// React Navigation
import { useNavigation } from "@react-navigation/native";

// Custom Components
import { OnboardingLayout } from "../../../components/OnboardingLayout/OnboardingLayout";

export const Onboarding1Screen = () => {
    const navigation = useNavigation();

    return (
        <OnboardingLayout
            image={require("../../../assets/image/onboarding1.png")}
            imageWidth={272}
            imageHeight={300}
            title="Discover your next favourite restaurant"
            subtitle="Find the best spots around you — from hidden gems to crowd favourites, all in one place."
            activeIndex={0}
            onSkip={() => navigation.navigate("Register")}
            onContinue={() => navigation.navigate("Onboarding2")}
        />
    );
};