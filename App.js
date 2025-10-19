// App.js
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import CalendarScreen from './CalendarScreen';
import MyFlowersScreen from './MyFlowersScreen';
import GuideScreen from './GuideScreen';
import SettingsScreen from './SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Календар" component={CalendarScreen} />
        <Tab.Screen name="Мої квіти" component={MyFlowersScreen} />
        <Tab.Screen name="Довідник" component={GuideScreen} />
        <Tab.Screen name="Налаштування" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}