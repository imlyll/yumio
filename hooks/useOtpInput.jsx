// React
import { useRef, useState } from "react";

// Constants
import { colors } from "@constants/color";

export const useOtpInput = (count = 4) => {
    const refs = useRef([]);
    const [values, setValues] = useState(Array(count).fill(""));
    const [focusedIndex, setFocusedIndex] = useState(null);

    const setValueAt = (i, value) => {
        setValues((prev) => {
            const next = [...prev];
            next[i] = value;
            return next;
        });
    };

    const handleText = (text, i) => {
        if (text === "") {
            setValueAt(i, "");
            if (i > 0) refs.current[i - 1].focus();
            return;
        }

        if (!/^[0-9]$/.test(text)) {
            setValueAt(i, "");
            return;
        }

        setValueAt(i, text);
        if (i < count - 1) {
            refs.current[i + 1].focus();
        } else {
            refs.current[i].blur();
        }
    };

    const handleKeyPress = (e, i) => {
        if (e.nativeEvent.key === "Backspace" && !values[i] && i > 0) {
            setValueAt(i - 1, "");
            refs.current[i - 1].focus();
        }
    };

    const getBorderColor = (i) => {
        if (focusedIndex === i) return colors.dangerColor;
        if (values[i]) return colors.secondaryColor;
        return colors.borderColor;
    };

    const getInputProps = (i) => ({
        ref: (el) => (refs.current[i] = el),
        value: values[i],
        onChangeText: (text) => handleText(text, i),
        onKeyPress: (e) => handleKeyPress(e, i),
        onFocus: () => setFocusedIndex(i),
        onBlur: () => setFocusedIndex(null),
        keyboardType: "number-pad",
        maxLength: 1,
    });

    const code = values.join("");
    const isComplete = code.length === count;

    return { values, code, isComplete, getInputProps, getBorderColor };
};