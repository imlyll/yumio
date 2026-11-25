// React Navigation
import { useNavigation } from "@react-navigation/native";

// Custom Components
import { OnboardingLayout } from "../../../components/OnboardingLayout/OnboardingLayout";

export const Onboarding3Screen = () => {
    const navigation = useNavigation();

    return (
        <OnboardingLayout
            image={require("../../../assets/image/onboarding3.png")}
            imageWidth={202}
            imageHeight={197}
            title="Share lists with friends & family"
            subtitle="Plan meals together, share your favourite spots and discover what the people you trust recommend."
            activeIndex={2}
            onSkip={() => navigation.navigate("Register")}
            onContinue={() => navigation.navigate("Register")}
        />
    );
};