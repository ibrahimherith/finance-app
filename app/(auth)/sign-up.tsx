import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Text, View } from "react-native";

import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { Link } from "expo-router";
import { auth } from "../../lib/firebaseConfig";

const SignUp = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    setIsSubmitting(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await updateProfile(user, { displayName: name });

      Alert.alert("Success", `Welcome ${user.email}`);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="bg-white w-full px-5 py-6 gap-8 rounded-xl">
      <Text className="text-2xl font-bold">Sign Up</Text>

      <View className="gap-4">
        <CustomInput label="Name" value={name} onChangeText={setName} />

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
        title="Create Account"
        onPress={handleSignUp}
        isLoading={isSubmitting}
      />

      <View className="flex justify-center mt-5 flex-row gap-2">
        <Text className="base-regular">Already have an account?</Text>
        <Link
          href={"/sign-in"}
          className="base-bold underline font-bold text-primary"
        >
          Login
        </Link>
      </View>
    </View>
  );
};

export default SignUp;
