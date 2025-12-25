import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { post } from "../../../utils/Api";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";

const formData = global.FormData;

const SignUpScreen = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  //const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const onSignInPressed = () => {
    navigation.navigate("SignIn");
  };

  const onRegisterPressed = async () => {
    if (confirmPassword != password) {
      alert("Passwords do not match");
      return;
    }

    let data = {
      email: email,
      password: password,
    };

    post("auth/register", data)
      .then((res) => {
        console.log(res);
        alert("Account created successfully");

        navigation.navigate("Home");
      })
      .catch((error) => {
        alert(error.response.data.message);
      });
  };

  return (
    <ScrollView>
      <View style={style.container}>
        <Text style={style.title}>Create an account</Text>

        <CustomInput
          placeholder="Email"
          value={email}
          setValue={setEmail}
          secure={false}
        ></CustomInput>
        <CustomInput
          placeholder="Password"
          value={password}
          setValue={setPassword}
          secure={true}
        ></CustomInput>
        <CustomInput
          placeholder="Confirm Password"
          value={confirmPassword}
          setValue={setConfirmPassword}
          secure={true}
        ></CustomInput>

        <CustomButton
          text="Sign Up"
          onPress={onRegisterPressed}
          type="PRIMARY"
        ></CustomButton>
        <CustomButton
          text="Already has a account? Login here!"
          onPress={onSignInPressed}
          type="TERTIARY"
        ></CustomButton>
      </View>
    </ScrollView>
  );
};

const style = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    margin: 20,
    fontSize: 30,
    color: "#051C60",
    fontWeight: "bold",
  },
});

export default SignUpScreen;
