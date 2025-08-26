import React from "react";
import { Dimensions, View } from "react-native";
import { PieChart } from "react-native-chart-kit";

export default function MyPieChart() {
  const screenWidth = Dimensions.get("window").width;

  const data = [
    {
      name: "Food",
      population: 215,
      color: "#f54242",
      legendFontColor: "#333",
      legendFontSize: 12,
    },
    {
      name: "Transport",
      population: 120,
      color: "#42a5f5",
      legendFontColor: "#333",
      legendFontSize: 12,
    },
    {
      name: "Shopping",
      population: 90,
      color: "#66bb6a",
      legendFontColor: "#333",
      legendFontSize: 12,
    },
    {
      name: "Other",
      population: 50,
      color: "#ffca28",
      legendFontColor: "#333",
      legendFontSize: 12,
    },
  ];

  return (
    <View>
      <PieChart
        data={data}
        width={screenWidth - 16}
        height={220}
        accessor={"population"}
        backgroundColor={"transparent"}
        paddingLeft={"15"}
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        absolute // shows values instead of percentages
      />
    </View>
  );
}
