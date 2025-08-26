import React from "react";
import { Text, View } from "react-native";

type RecurringBillItemProps = {
  title: string;
  amount: string;
};

const RecurringBillItem = ({ title, amount }: RecurringBillItemProps) => {
  return (
    <View className="flex-row justify-between items-center px-4 py-5 bg-Beige-100 rounded-xl border-l-4 border-black">
      <Text className="text-xl">{title}</Text>
      <Text className="text-xl font-bold">{amount}</Text>
    </View>
  );
};

export default RecurringBillItem;
