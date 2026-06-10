import { toast, ToastPosition } from "@backpackapp-io/react-native-toast";
import { useRouter } from "expo-router";
import { useFormik } from "formik";
import md5 from "md5";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import axios from "../../utils/axios.config";

import MobileInput from "@/app/components/MobileInput";
import Button from "../../components/Button";
import StyledInput from "../../components/Input";
import TranslatedText from "../../components/TranslatedText";
import { useTheme } from "../../utils/ThemeContext";
import { createStyles } from "./styles";

interface RegisterProps {}

const Register: React.FC<RegisterProps> = () => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      name: "",
      countryCode: "",
      mobileNumber: "",
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      const response = await axios.post("/", {
        method: "register",
        user_name: values.name,
        country_code: values.countryCode,
        email_id: values.email,
        password: md5(values.password),
      });
      const data = response.data;
      console.warn(data);

      if (data.status === 1) {
        toast.success("Successfully registered! Please log in", {
          position: ToastPosition.BOTTOM,
        });
      } else {
        toast.error("Error Occurred, please try again later.", {
          position: ToastPosition.BOTTOM,
        });
      }
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TranslatedText text="Join Deep Stories" style={styles.title} />
        <TranslatedText
          text="Sign up and discover new stories, personalized content, and exclusive content"
          style={styles.titleDescription}
        />

        <View style={styles.content}>
          <StyledInput
            placeholder="John Doe"
            icon="account"
            value={formik.values.name}
            handleChange={formik.handleChange("name")}
            handleBlur={formik.handleBlur("name")}
          />
          <MobileInput
            countryCode={formik.values.countryCode}
            mobileNumber={formik.values.mobileNumber}
            handleChangeMobileNumber={formik.handleChange("mobileNumber")}
            handleBlur={formik.handleBlur("mobileNumber")}
            handleChangeCountryCode={formik.handleChange("countryCode")}
          />
          <StyledInput
            placeholder="aidentparker@gmail.com"
            icon="email"
            value={formik.values.email}
            handleChange={formik.handleChange("email")}
            handleBlur={formik.handleBlur("email")}
          />
          <StyledInput
            placeholder="Enter password"
            icon="lock"
            password
            value={formik.values.password}
            handleChange={formik.handleChange("password")}
            handleBlur={formik.handleBlur("password")}
          />
          <Button
            title="Access Now!"
            marginTop={20}
            width="100%"
            onPress={formik.handleSubmit}
          />
        </View>
        <TouchableOpacity onPress={() => router.navigate("/pages/Login")}>
          <Text style={styles.bottomText}>
            Already have account?{" "}
            <Text style={styles.bottomTextGreen}>Log In</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Register;
