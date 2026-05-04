
import React from "react";
import { View, Text, Button,Image } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StoreScreen from "../Screen/StoreScreen";
import ExplorScreen from "../Screen/ExplorScreen";
// import BeveragScreen from "..../Screen/BeveragScreen"
import CartScreen from "../Screen/CartScreen";
import FavouriteScreen from "../Screen/FavouriteScreen";

import StackNavigator from "./StackNavigator";
import BeveragScreen from "../Screen/BeveragScreen";
// import ExplorScreen from "../Screen/ExplorScreen";
// import {HomeScreen} from "../Screen/HomeScreen"
// import { Image } from "react-native";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();



function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Home Screen</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("Details")}
      />
    </View>
  );
}

function DetailsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Details Screen</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Profile Screen</Text>
    </View>
  );
}


function ProcessedScreen1() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>ProcessedScreen Screen</Text>
    </View>
  );
}


//////////////////////
// Stack inside Tab
//////////////////////

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen  name="store" component={StoreScreen} options={{
        headerShown:false,
        
      }} />

{/* <NavigationContainer> */}

{/* <StackNavigator> */}

      <Stack.Screen name="Explor" component={ExplorScreen} />


{/* <Stack.Screen name="BeveragScreen" component={BeveragScreen} /> */}

{/* </StackNavigator> */}

{/* </NavigationContainer> */}

      <Stack.Screen name="CartScreen" component={CartScreen} />

      <Stack.Screen name="Favourite" component={FavouriteScreen}/>

<Stack.Screen name="details" component={DetailsScreen}/>



    </Stack.Navigator>

  );
}


export default function MainNavigation() {
  return (
    <NavigationContainer>
      <Tab.Navigator
      screenOptions={{
        tabBarStyle:{
          borderTopLeftRadius:15,
          borderTopRightRadius:15,
        }
      }}>
        <Tab.Screen name="store" component={StoreScreen} options={{
          headerShown:false,
          tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
          tabBarIcon: ({ focused,  size }) => (
      <Image
        source={require('../../assets/image/store.png')}  // adjust path!
        style={{ width:20, size, height:20, size, tintColor: focused ? '#53B175' : '#030303' }}  // optional tint
      />
    ),
  }}

  

/>
       
       
         
      
        <Tab.Screen name="Explore" component={ExplorScreen} 
        options={{headerShown:false,
 tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
        tabBarIcon: ({ focused,  size }) => (
      <Image
        source={require('../../assets/image/explor.png')}  // adjust path!
        style={{ width:28.35, size, height:18.31, size, tintColor: focused ? '#53B175' : '#030303' }}  // optional tint
      />





      
    ),
  }}
/>
        





        <Tab.Screen name="Cart" component={CartScreen}
        options={{headerShown:false,
           tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303', 
          tabBarIcon: ({ focused,  size }) => (
      <Image
        source={require('../../assets/image/cart.png')}  // adjust path!
        style={{ width:21.97, size, height:19.56, size, tintColor: focused ? '#53B175' : '#030303' }}  // optional tint
      />
    ),
  }}
/>
        
     
        
        
        
        
        
        <Tab.Screen name="Favourite" component={FavouriteScreen}
        options={{headerShown:false,
           tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
                tabBarIcon: ({ focused,  size }) => (
      <Image
        source={require('../../assets/image/dil.png')}  // adjust path!
        style={{ width:24, size, height:24, size, tintColor: focused ? '#53B175' : '#030303' }}  // optional tint
      />
    ),
  }}
/>
        
        <Tab.Screen name="account" component={DetailsScreen}
        options={{headerShown:false,
           tabBarActiveTintColor:'#53B175',
          tabBarInactiveTintColor:'#030303',
                tabBarIcon: ({ focused,  size }) => (
      <Image
        source={require('../../assets/image/pro.png')}  // adjust path!
        style={{ width:24, size, height:24, size, tintColor: focused ? '#53B175' : '#030303' }}  // optional tint
      />
    ),
  }}
/>      
        
    
        
        


      </Tab.Navigator>
    </NavigationContainer>
  );
}