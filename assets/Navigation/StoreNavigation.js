
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import StoreScreen from "../Screen/StoreScreen";
import ProductdetailScreen from "../Screen/ProductdetailScreen";

const Stack = createNativeStackNavigator();

export default function StoreNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="StoreScreen"
        component={StoreScreen}
      />

      <Stack.Screen
        name="ProductdetailScreen"
        component={ProductdetailScreen}
      />
    </Stack.Navigator>
  );
}