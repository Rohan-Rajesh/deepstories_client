import { moderateScale } from "@/app/utils/metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",

    borderRadius: 7,
  },
  title: {
    color: "white",
    fontSize: moderateScale(14),
    fontFamily: "Poppins-Bold",
  },
});

export default styles;
