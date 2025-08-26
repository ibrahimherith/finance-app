import React from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";

type TransactionItemProps = {
  image: ImageSourcePropType;
  name: string;
  amount: string;
  date: string;
};

const TransactionItem = ({
  image,
  name,
  amount,
  date,
}: TransactionItemProps) => {
  return (
    <View className="flex-row justify-between items-center">
      <View className="flex-row items-center gap-4">
        <Image source={image} className="w-12 h-12 rounded-full" />
        <Text className="text-xl font-bold">{name}</Text>
      </View>
      <View className="gap-3 text-end">
        <Text className="text-xl text-right font-bold">{amount}</Text>
        <Text>{date}</Text>
      </View>
    </View>
  );
};

export default TransactionItem;
