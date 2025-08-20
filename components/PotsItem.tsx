import React from "react";
import { Text, View } from "react-native";

const PotsItem = ({ color, title, value }: PotsItemProps) => {
  return (
    <View className={`w-[48%] flex mb-3 border-l-4 pl-4 border-${color}`}>
      <Text className="text-gray-700">{title}</Text>
      <Text className="font-bold text-gray-900">{value}</Text>
    </View>
  );
};

export default PotsItem;
