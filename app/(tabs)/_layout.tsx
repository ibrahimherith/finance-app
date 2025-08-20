import cn from "clsx";
import { Tabs } from "expo-router";
import React from "react";

import { View } from "react-native";
import NavBudgets from "../../assets/images/icon-nav-budgets.svg";
import NavOverview from "../../assets/images/icon-nav-overview.svg";
import NavPots from "../../assets/images/icon-nav-pots.svg";
import NavBills from "../../assets/images/icon-nav-recurring-bills.svg";
import NavTransactions from "../../assets/images/icon-nav-transactions.svg";

const TabBarIcon = ({ focused, children }: TabBarIconProps) => (
  <View
    className={cn(
      focused
        ? "flex justify-center items-center bg-Beige-100 w-20 h-12 rounded-t-md"
        : ""
    )}
  >
    {children}
  </View>
);

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#201F24",
          paddingTop: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused}>
              <NavOverview />
            </TabBarIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Transactions",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused}>
              <NavTransactions />
            </TabBarIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="budgets"
        options={{
          title: "Budgets",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused}>
              <NavBudgets />
            </TabBarIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="pots"
        options={{
          title: "Pots",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused}>
              <NavPots />
            </TabBarIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="bills"
        options={{
          title: "Recurring Bills",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused}>
              <NavBills />
            </TabBarIcon>
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
