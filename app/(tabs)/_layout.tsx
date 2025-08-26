import cn from "clsx";
import { Redirect, Tabs } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { View } from "react-native";

import NavBudgets from "../../assets/images/icon-nav-budgets.svg";
import NavOverview from "../../assets/images/icon-nav-overview.svg";
import NavPots from "../../assets/images/icon-nav-pots.svg";
import NavBills from "../../assets/images/icon-nav-recurring-bills.svg";
import NavTransactions from "../../assets/images/icon-nav-transactions.svg";
import { auth } from "../../lib/firebaseConfig";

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
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
    });

    return () => unsubscribe();
  }, []);

  if (isAuthenticated === null) return null;

  if (!isAuthenticated) return <Redirect href="/sign-in" />;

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
