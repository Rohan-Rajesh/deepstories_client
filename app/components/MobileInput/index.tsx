import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

import { HandleBlur } from "@/app/types/formik";
import { horizontalScale, verticalScale } from "@/app/utils/metrics";
import { useTheme } from "../../utils/ThemeContext";

interface MobileInputProps {
  countryCode: string;
  mobileNumber: string;
  handleChangeCountryCode: (text: string) => void;
  handleChangeMobileNumber: (text: string) => void;
  handleBlur: HandleBlur;
}

const MobileInput = ({
  countryCode,
  mobileNumber,
  handleChangeCountryCode,
  handleChangeMobileNumber,
  handleBlur,
}: MobileInputProps) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = React.useState(false);
  const styles = createStyles(colors, isFocused);

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="phone"
        size={24}
        color={isFocused ? "#35A764" : "#666"}
      />

      {/* Country Code Input */}
      <TextInput
        placeholder="+1"
        placeholderTextColor="#666"
        value={countryCode}
        onChangeText={handleChangeCountryCode}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          handleBlur(e);
        }}
        style={[styles.input, styles.countryCodeInput]}
        maxLength={4}
        keyboardType="phone-pad"
      />

      {/* Divider */}
      <View style={styles.divider} />

      {/* Mobile Number Input */}
      <TextInput
        placeholder="Phone number"
        placeholderTextColor="#666"
        value={mobileNumber}
        onChangeText={handleChangeMobileNumber}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          handleBlur(e);
        }}
        style={[styles.input, styles.mobileInput]}
        keyboardType="phone-pad"
      />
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
      fontSize: 16,
      marginTop: 5,
      fontFamily: "Poppins-Regular",
      color: isFocused ? "#35A764" : colors.text,
    },
    countryCodeInput: {
      width: horizontalScale(40),
    },
    mobileInput: {
      flex: 1,
    },
    divider: {
      width: 1,
      height: 24,
      backgroundColor: "#444",
    },
  });

export default MobileInput;
