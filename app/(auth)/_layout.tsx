import { Slot } from "expo-router";
import React from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FinanceLogo from "@/assets/images/logo-large.svg";

const AuthLayout = () => {
  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView className="flex-1 bg-Beige-100">
        <View className="bg-black items-center px-10 py-6 w-full">
          <FinanceLogo />
        </View>

        <View className="px-4 py-6 flex-1 h-full justify-center items-center">
          <Slot />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default AuthLayout;
