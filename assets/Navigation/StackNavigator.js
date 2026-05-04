import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createNativeStackNavigator } from '@react-navigation/native-stack'
import SplashScreen from '../Screen/SplashScreen'
import OnboardingScreen from '../Screen/OnboardingScreen'
import SigninScreen from '../Screen/SigninScreen'
import NumberScreen from '../Screen/NumberScreen'
import VerificationScreen from '../Screen/VerificationScreen'
import SelectLocationScreen from '../Screen/SelectLocationScreen'
import LoginScreen from '../Screen/LoginScreen'
import SignupScreen from '../Screen/SignupScreen'
import BottomTabNavigator from './BottomtabNavigation'
import OrderAcceptedScreen from '../Screen/OrderAcceptedScreen';
import CartScreen from '../Screen/CartScreen';


const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    
    <Stack.Navigator initialRouteName='SplashScreen' screenOptions={{headerShown:false}} >
        
        <Stack.Screen name='SplashScreen' component={SplashScreen}/>

        <Stack.Screen  name='OnboardingScreen' component={OnboardingScreen}/>

<Stack.Screen  name='SigninScreen' component={SigninScreen}/>

<Stack.Screen  name='NumberScreen' component={NumberScreen}/>

<Stack.Screen  name='VerificationScreen' component={VerificationScreen}/>

<Stack.Screen  name='SelectLocationScreen' component={SelectLocationScreen}/>

<Stack.Screen  name='LoginScreen' component={LoginScreen}/>

<Stack.Screen  name='SignupScreen' component={SignupScreen}/>

<Stack.Screen  name='BottomtabNavigation'  component={BottomTabNavigator}/>

<Stack.Screen  name='OrderAcceptedScreen' component={OrderAcceptedScreen}/>

<Stack.Screen  name='CartScreen' component={CartScreen}/>

    </Stack.Navigator>

      
      
  

  );
}