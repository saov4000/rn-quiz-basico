import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import Quest01 from '../screens/Quest01';
import Quest02 from '../screens/Quest02';
import Final from '../screens/Final';

const Stack = createStackNavigator();

export function Routes() {
  return (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Quest01" component={Quest01} />
            <Stack.Screen name="Quest02" component={Quest02} />
            <Stack.Screen name="Final" component={Final} />
        </Stack.Navigator>
    </NavigationContainer>
  );
}