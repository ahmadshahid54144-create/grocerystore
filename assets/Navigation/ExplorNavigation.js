
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ExplorScreen from "../Screen/ExplorScreen";
import BeveragScreen from "../Screen/BeveragScreen";




const Stack = createNativeStackNavigator();

export default function ExplorNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="ExplorScreen"
        component={ExplorScreen}
      />

      <Stack.Screen
        name="BeveragScreen"
        component={BeveragScreen}
      />
    </Stack.Navigator>
  );
}