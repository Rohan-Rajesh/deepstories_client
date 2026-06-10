import { StyleSheet } from "react-native";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../utils/metrics";

export const createStyles = (colors: { background: string; text: string }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      marginTop: verticalScale(50),
    },
    title: {
      textAlign: "center",
      fontFamily: "Poppins-Bold",
      fontSize: moderateScale(24),
    },
    titleDescription: {
      marginTop: verticalScale(10),

      textAlign: "center",
      fontFamily: "Poppins-Regular",
      fontSize: moderateScale(12),
    },
    content: {
      marginHorizontal: horizontalScale(10),

      marginTop: "10%",
    },
    bottomText: {
      marginTop: verticalScale(15),
      textAlign: "center",

      color: colors.text,
      fontFamily: "Poppins-Regular",
    },
    bottomTextGreen: {
      color: "#35A764",
    },
  });
