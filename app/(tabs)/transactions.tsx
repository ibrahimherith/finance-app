import TransactionItem from "@/components/TransactionItem";
import { images } from "@/constants";
import { Filter, Search, SortDesc } from "lucide-react-native";
import React from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const transactions = [
  {
    id: "1",
    name: "Emma Richardson",
    amount: "+75.45",
    date: "18 Aug 2029",
    image: images.emma,
  },
  {
    id: "2",
    name: "Savory Bites Bistro",
    amount: "-55.50",
    date: "19 Aug 2029",
    image: images.savory,
  },
  {
    id: "3",
    name: "Daniel Carter",
    amount: "+150.00",
    date: "20 Aug 2029",
    image: images.daniel,
  },
];

const Transactions = () => {
  return (
    <SafeAreaView className="flex-1 px-4 py-6 bg-Beige-100">
      <View className="mb-8">
        <Text className="text-2xl font-bold">Transactions</Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerClassName="bg-white px-5 py-6"
        renderItem={({ item }) => (
          <TransactionItem
            name={item.name}
            image={item.image}
            amount={item.amount}
            date={item.date}
          />
        )}
        ItemSeparatorComponent={() => (
          <View className="border-b border-gray-200 my-5" />
        )}
        ListHeaderComponent={() => (
          <View className="flex-row justify-between items-center mb-6">
            <View className="relative flex flex-row items-center justify-between border bg-white rounded-xl">
              <TextInput
                className="w-2/3 p-5"
                placeholder="Search transaction"
                returnKeyType="search"
              />

              <TouchableOpacity className="pr-5" onPress={() => {}}>
                <Search size={24} />
              </TouchableOpacity>
            </View>
            <View className="flex-row-reverse items-center gap-4">
              <TouchableOpacity>
                <Filter size={24} />
              </TouchableOpacity>
              <TouchableOpacity>
                <SortDesc size={24} />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={() => (
          <View className="mt-6">
            <Text>Footer</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default Transactions;
