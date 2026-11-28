// React
import { useMemo } from "react";

// React Navigation
import { useNavigation, CommonActions } from "@react-navigation/native";

export const useNavigate = () => {
    const navigation = useNavigation();

    return useMemo(
        () => ({
            navigate: (name, params) => navigation.navigate(name, params),

            goBack: () => {
                if (navigation.canGoBack()) navigation.goBack();
            },

            replace: (name, params) => navigation.replace(name, params),

            reset: (name, params) =>
                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [{ name, params }],
                    })
                ),
        }),
        [navigation]
    );
};