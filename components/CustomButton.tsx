import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

interface CustomButtonProps {
  onPress?: () => void;
  title?: string;
  style?: string;
  textStyle?: string;
  isLoading?: boolean;
}

const CustomButton = ({
  onPress,
  title = "Click Me",
  isLoading = false,
}: CustomButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View className="flex-center flex-row justify-center items-center p-4 bg-black rounded-xl">
        {isLoading ? (
          <ActivityIndicator size="small" color="white" />
        ) : (
          <Text className="text-white font-bold">{title}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton;
