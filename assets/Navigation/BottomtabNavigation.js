

import React from 'react'; 
import { Image } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CartScreen from "../Screen/CartScreen";
import FavouriteScreen from "../Screen/FavouriteScreen";
import StoreNavigation from "./StoreNavigation";
import ExplorNavigation from "./ExplorNavigation";
import AccountScreen from "../Screen/AccountScreen";



const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
        },
      }}
    >



      <Tab.Screen
        name="Store"
        component={StoreNavigation}
        options={{
                      tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
          tabBarIcon: ({ focused }) => (
           
            <Image
              source={require("../../assets/image/store.png")}
              style={{ width: 20, height: 20, tintColor: focused ? "#53B175" : "#030303" }}
            />
          ), 
        }}
      />
      




      <Tab.Screen
        name="Explore"
        component={ExplorNavigation}
        options={{
                      tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/image/explor.png")}
              style={{ width: 28, height: 18, tintColor: focused ? "#53B175" : "#030303" }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
                      tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
       tabBarIcon: ({ focused }) => (
  <Image
    source={require("../../assets/image/cart.png")}
    style={{width: 22,height: 19,tintColor: focused ? "#53B175" : "#030303",}}
/>
   )
        }}
      />

      <Tab.Screen
        name="Favourite"
        component={FavouriteScreen}
        options={{
                      tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/image/dil.png")}
              style={{ width: 24, height: 24, tintColor: focused ? "#53B175" : "#030303" }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
                      tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/image/pro.png")}
              style={{ width: 24, height: 24, tintColor: focused ? "#53B175" : "#030303" }}
           
              />
  ),
   }}
      />
    </Tab.Navigator>
  );
}
