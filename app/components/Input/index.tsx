import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

import { HandleBlur, HandleChange } from "@/app/types/formik";
import { horizontalScale, verticalScale } from "@/app/utils/metrics";
import { useTheme } from "../../utils/ThemeContext";

interface StyledInputProps {
  placeholder: string;
  icon: any;
  rightIcon?: any;
  password?: boolean;
  value: string;
  handleChange: HandleChange;
  handleBlur: HandleBlur;
}

const StyledInput = ({
  placeholder,
  icon,
  rightIcon,
  value,
  handleChange,
  handleBlur,
  password,
}: StyledInputProps) => {
  const { colors } = useTheme();

  const [isFocused, setIsFocused] = React.useState(false);
  const styles = createStyles(colors, isFocused);

  const [secureTextEntry, setSecureTextEntry] = React.useState<boolean>(
    password || false
  );

  const changePasswordState = () => {
    if (secureTextEntry) {
      setSecureTextEntry(false);
    } else {
      setSecureTextEntry(true);
    }
  };

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name={icon}
        size={24}
        color={isFocused ? "#35A764" : "#666"}
      />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#666"
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          handleBlur(e);
        }}
        style={styles.input}
        autoCapitalize="none"
      />
      {password ? (
        <Pressable onPress={changePasswordState}>
          <MaterialCommunityIcons
            name={secureTextEntry ? "eye-off-outline" : "eye-outline"}
            size={24}
            color={isFocused ? "#35A764" : "#666"}
          />
        </Pressable>
      ) : null}
    </View>
  );
};

const createStyles = (colors: any, isFocused: boolean) =>
  StyleSheet.create({
    container: {
      marginTop: verticalScale(10),
      paddingHorizontal: horizontalScale(16),
      paddingVertical: verticalScale(2),

      flexDirection: "row",
      alignItems: "center",
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isFocused ? "#35A764" : "#444",
      backgroundColor: "transparent",
      gap: 12,
    },
    input: {
      flex: 1,
      fontSize: 16,
      marginTop: 5,
      fontFamily: "Poppins-Regular",
      color: isFocused ? "#35A764" : colors.text,
    },
  });

export default StyledInput;
