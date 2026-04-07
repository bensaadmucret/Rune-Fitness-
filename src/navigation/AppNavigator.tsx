import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';

import { DashboardScreen } from '../features/dashboard/DashboardScreen';
import { ExploreScreen } from '../features/explore/ExploreScreen';
import { ScheduleScreen } from '../features/schedule/ScheduleScreen';
import { RuneAIScreen } from '../features/runeai/RuneAIScreen';
import { MoreScreen } from '../features/premium/MoreScreen';

const Tab = createBottomTabNavigator();

import { useTranslation } from '../../node_modules/react-i18next';

export const AppNavigator = () => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.text,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.primary,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          height: 90,
          paddingBottom: 30,
          paddingTop: 10,
          position: 'absolute',
          bottom: 0,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0
        },
        tabBarLabelStyle: {
          fontWeight: 'bold',
          fontSize: 10,
        }
      }}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          tabBarLabel: t('tabs.home'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={24} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          tabBarLabel: t('tabs.explore'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass" size={24} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Activity"
        component={ScheduleScreen}
        options={{
          tabBarLabel: t('tabs.activity'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="analytics" size={24} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Rune-AI"
        component={RuneAIScreen}
        options={{
          tabBarLabel: t('tabs.runeai'),
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="robot-outline" size={24} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          tabBarLabel: t('tabs.more'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid" size={24} color={color} />
          )
        }}
      />
    </Tab.Navigator>
  );
};
