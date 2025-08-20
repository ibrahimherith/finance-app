import React from "react";
import { Text, View } from "react-native";

const StatCard = ({
  label,
  value,
  bgClass = "bg-white",
  textClass = "text-gray-700",
  valueClass = "text-gray-900",
}: StatCardProps) => {
  return (
    <View className={`${bgClass} rounded-xl p-5 mb-4`}>
      <Text className={`${textClass}`}>{label}</Text>
      <Text className={`${valueClass} text-3xl font-bold mt-1`}>{value}</Text>
    </View>
  );
};

export default StatCard;
