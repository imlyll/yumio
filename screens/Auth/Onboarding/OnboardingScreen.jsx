// React
import { useState } from "react";

// Custom Hooks
import { useNavigate } from "@hooks/useNavigate";

// Custom Components
import { OnboardingLayout } from "@components/OnboardingLayout/OnboardingLayout";

// Data
const slides = [
    {
        image: require("@assets/image/onboarding1.png"),
        imageWidth: 272,
        imageHeight: 300,
        title: "Discover your next favourite restaurant",
        subtitle: "Find the best spots around you - from hidden gems to crowd favourites, all in one place.",
    },
    {
        image: require("@assets/image/onboarding2.png"),
        imageWidth: 246,
        imageHeight: 216,
        title: "Save the places you love",
        subtitle: "Create your own lists, organise favourites and revisit your best dining experiences anytime.",
    },
    {
        image: require("@assets/image/onboarding3.png"),
        imageWidth: 202,
        imageHeight: 197,
        title: "Share lists with friends & family",
        subtitle: "Plan meals together, share your favourite spots and discover what the people you trust recommend.",
    },
];

export const OnboardingScreen = () => {
    const { navigate } = useNavigate();
    const [index, setIndex] = useState(0);

    const isLast = index === slides.length - 1;

    const handleContinue = () => {
        if (isLast) {
            navigate("Register");
        } else {
            setIndex(index + 1);
        }
    };

    const current = slides[index];

    return (
        <OnboardingLayout 
            image={current.image}
            imageWidth={current.imageWidth}
            imageHeight={current.imageHeight}
            title={current.title}
            subtitle={current.subtitle}
            activeIndex={index}
            total={slides.length}
            onSkip={() => navigate("Register")}
            onContinue={handleContinue}
        />
    );
};