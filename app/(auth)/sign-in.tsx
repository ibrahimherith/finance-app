import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Text, View } from "react-native";

import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { Link, useRouter } from "expo-router";
import { auth } from "../../lib/firebaseConfig";

const SignIn = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    setIsSubmitting(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      Alert.alert("Success", `Welcome ${user.email}`);

      router.replace("/");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="bg-white w-full px-5 py-6 gap-8 rounded-xl">
      <Text className="text-2xl font-bold">Login</Text>

      <View className="gap-4">
        <CustomInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <CustomInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />
      </View>

      <CustomButton
        title="Login"
        onPress={handleSignIn}
        isLoading={isSubmitting}
      />

      <View className="flex justify-center mt-5 flex-row gap-2">
        <Text className="base-regular">Need to create an account?</Text>
        <Link
          href={"/sign-up"}
          className="base-bold underline font-bold text-primary"
        >
          Sign Up
        </Link>
      </View>
    </View>
  );
};

export default SignIn;
