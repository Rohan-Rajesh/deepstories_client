import { verticalScale } from "@/app/utils/metrics";
import React from "react";
import { Platform, Text, TouchableOpacity } from "react-native";
import Spinner from "react-native-spinkit";
import styles from "./styles";

interface ButtonProps {
  title: string;
  marginTop?: number;
  width?: string | number;
  height?: number;
  bgColor?: string;
  onPress?: any;
  disabled?: boolean;
  loading?: boolean;
  leftAccessory?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  title,
  marginTop,
  width,
  height,
  onPress,
  bgColor,
  disabled,
  loading,
  leftAccessory,
}) => {
  return (
    <TouchableOpacity
      style={{
        ...styles.container,
        marginTop: verticalScale(marginTop || 0),
        width: width || "90%",
        backgroundColor: disabled
          ? "rgba(53, 167, 100, 0.6)"
          : bgColor || "#35A764",
        height: height || 50,
      }}
      onPress={onPress}
      disabled={disabled}
    >
      {leftAccessory && leftAccessory}
      {loading ? (
        <Spinner
          color="white"
          size={Platform.OS === "ios" ? 20 : 27}
          type="Circle"
          style={{ marginTop: Platform.OS === "ios" ? -5 : 0 }}
        />
      ) : (
        <Text style={styles.title}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
