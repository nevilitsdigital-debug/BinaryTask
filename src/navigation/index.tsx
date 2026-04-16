import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import CartScreen from '../screens/CartScreen/CartScreen';
import CheckoutScreen from '../screens/Checkout/CheckoutScreen';
import OrderSummery from '../screens/OrderSummery/OrderSummery';

const Stack = createNativeStackNavigator();

const MainNavigation = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName='HomeScreen' screenOptions={{headerShown: false}}>
            <Stack.Screen name='HomeScreen' component={HomeScreen} />
            <Stack.Screen name='CartScreen' component={CartScreen} />
            <Stack.Screen name='CheckoutScreen' component={CheckoutScreen} />
            <Stack.Screen name='OrderSummery' component={OrderSummery} />
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default MainNavigation;