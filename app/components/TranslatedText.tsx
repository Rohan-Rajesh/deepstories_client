import React from "react";
// import { useTranslation } from "react-i18next";
import { StyleProp, Text, TextStyle } from "react-native";
import { useTheme } from "../utils/ThemeContext";

interface TranslatedTextProps {
  text: string;
  style?: StyleProp<TextStyle>;
}

const TranslatedText: React.FC<TranslatedTextProps> = (props) => {
  //   const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <Text {...props} style={[{ color: colors.text }, props.style]}>
      {props.text}
    </Text>
  );
};

export default TranslatedText;
