import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import MyPieChart from "@/components/PieChart";
import PotsItem from "@/components/PotsItem";
import RecurringBillItem from "@/components/RecurringBillItem";
import StatCard from "@/components/StatCard";
import TransactionItem from "@/components/TransactionItem";
import { images } from "@/constants";
import CaretRight from "../../assets/images/icon-caret-right.svg";
import Pot from "../../assets/images/icon-pot.svg";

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

const recurringBills = [
  {
    id: "1",
    title: "Paid bills",
    amount: "175.45",
  },
  {
    id: "2",
    title: "Total upcoming",
    amount: "155.50",
  },
  {
    id: "3",
    title: "Due soon",
    amount: "59.00",
  },
];

export default function Index() {
  return (
    <SafeAreaView className="flex-1 px-4 py-6 bg-Beige-100">
      <ScrollView>
        <View className="flex-1 gap-3 mb-8">
          <Text className="text-xl font-bold">Overview</Text>

          <StatCard
            label="Current Balance"
            value="$4834.25"
            bgClass="bg-gray-900"
            textClass="text-white"
            valueClass="text-white"
          />

          <StatCard label="Income" value="$3814.25" />

          <StatCard label="Expenses" value="$1700.50" />
        </View>

        <View className="flex gap-6">
          {/* pots */}
          <View className="flex-1 bg-white px-5 py-6 gap-8 rounded-xl">
            <View className="flex-row justify-between">
              <Text className="text-2xl font-bold">Pots</Text>
              <TouchableOpacity
                onPress={() => {}}
                className="flex-row items-center gap-2"
              >
                <Text>See Details</Text>
                <CaretRight />
              </TouchableOpacity>
            </View>
            <View>
              <View className="flex-row items-center gap-4 p-4 mb-5 bg-Beige-100">
                <Pot />
                <View className="">
                  <Text>Total Saved</Text>
                  <Text className="text-3xl font-bold">$850</Text>
                </View>
              </View>
              <View className="flex-row flex-wrap gap-4">
                <PotsItem title="Savings" value="$159" color="Green" />
                <PotsItem title="Gift" value="$40" color="Cyan" />
                <PotsItem title="Concert Ticket" value="$110" color="Navy" />
                <PotsItem title="New Laptop" value="$10" color="Yellow" />
              </View>
            </View>
          </View>

          {/* transactions */}
          <View className="flex-1 bg-white px-5 py-6 gap-8 rounded-xl">
            <View className="flex-row justify-between">
              <Text className="text-2xl font-bold">Transactions</Text>
              <TouchableOpacity
                onPress={() => {}}
                className="flex-row items-center gap-2"
              >
                <Text>View All</Text>
                <CaretRight />
              </TouchableOpacity>
            </View>
            <FlatList
              data={transactions}
              keyExtractor={(item) => item.id}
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
              scrollEnabled={false}
              nestedScrollEnabled={false}
            />
          </View>

          {/* budgets */}
          <View className="flex-1 bg-white px-5 py-6 gap-8 rounded-xl">
            <View className="flex-row justify-between">
              <Text className="text-2xl font-bold">Budgets</Text>
              <TouchableOpacity
                onPress={() => {}}
                className="flex-row items-center gap-2"
              >
                <Text>See Details</Text>
                <CaretRight />
              </TouchableOpacity>
            </View>

            <View>
              <MyPieChart />
            </View>
          </View>

          {/* recurring bills */}
          <View className="flex-1 bg-white px-5 py-6 gap-8 rounded-xl">
            <View className="flex-row justify-between">
              <Text className="text-2xl font-bold">Recurring Bills</Text>
              <TouchableOpacity
                onPress={() => {}}
                className="flex-row items-center gap-2"
              >
                <Text>See Details</Text>
                <CaretRight />
              </TouchableOpacity>
            </View>

            <FlatList
              data={recurringBills}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <RecurringBillItem title={item.title} amount={item.amount} />
              )}
              ItemSeparatorComponent={() => <View className="h-3" />}
              scrollEnabled={false}
              nestedScrollEnabled={false}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
