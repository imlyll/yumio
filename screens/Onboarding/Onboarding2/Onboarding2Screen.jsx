// React Navigation
import { useNavigation } from "@react-navigation/native";

// Custom Components
import { OnboardingLayout } from "../../../components/OnboardingLayout/OnboardingLayout";

export const Onboarding2Screen = () => {
    const navigation = useNavigation();

    return (
        <OnboardingLayout
            image={require("../../../assets/image/onboarding2.png")}
            imageWidth={246}
            imageHeight={216}
            title="Save the places you love"
            subtitle="Create your own lists, organise favourites and revisit your best dining experiences anytime."
            activeIndex={1}
            onSkip={() => navigation.navigate("Register")}
            onContinue={() => navigation.navigate("Onboarding3")}
        />
    );
};