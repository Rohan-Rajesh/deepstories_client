import { toast, ToastPosition } from "@backpackapp-io/react-native-toast";
import { useFormik } from "formik";
import md5 from "md5";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import axios from "../../utils/axios.config";

import { useRouter } from "expo-router";
import Button from "../../components/Button";
import StyledInput from "../../components/Input";
import TranslatedText from "../../components/TranslatedText";
import { useTheme } from "../../utils/ThemeContext";
import { createStyles } from "./styles";

interface LoginProps {}

const Login: React.FC<LoginProps> = () => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    onSubmit: async (values) => {
      const response = await axios.post("/", {
        method: "email_login",
        email_id: values.email,
        password: md5(values.password),
      });
      const data = response.data;
      console.warn(data);

      if (data.status === 1) {
        toast.success("Successfully logged in!", {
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
        <TranslatedText text="Hello Again!" style={styles.title} />
        <TranslatedText
          text="Sign in to your account and dive back into your personalized playlists and top tracks"
          style={styles.titleDescription}
        />
        <View style={styles.content}>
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
      </View>
      <TouchableOpacity onPress={() => router.navigate("/pages/Register")}>
        <Text style={styles.bottomText}>
          Don't have an account?{" "}
          <Text style={styles.bottomTextGreen}>Register</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;
