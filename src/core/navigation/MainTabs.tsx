import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { ComponentProps } from 'react';

import { CountryDetailsScreen } from '../../features/countries/screens/CountryDetailsScreen';
import { HomeScreen } from '../../features/countries/screens/HomeScreen';
import { ConverterScreen } from '../../features/currency/screens/ConverterScreen';
import { FavouritesScreen } from '../../features/favourites/screens/FavouritesScreen';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';
import { useAppSelector } from '../hooks';
import type { FavouritesStackParamList, HomeStackParamList, TabParamList } from './types';

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const FavouritesStack = createNativeStackNavigator<FavouritesStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function HomeNavigator() {
  const firstName = useAppSelector((state) => state.auth.user?.firstName);

  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="Countries"
        component={HomeScreen}
        options={{ title: `Hi, ${firstName ?? 'traveller'}` }}
      />
      <HomeStack.Screen name="CountryDetails" component={CountryDetailsScreen} />
    </HomeStack.Navigator>
  );
}

function FavouritesNavigator() {
  return (
    <FavouritesStack.Navigator>
      <FavouritesStack.Screen
        name="FavouritesList"
        component={FavouritesScreen}
        options={{ title: 'Favourites' }}
      />
      <FavouritesStack.Screen name="CountryDetails" component={CountryDetailsScreen} />
    </FavouritesStack.Navigator>
  );
}

type IconProps = { color: ComponentProps<typeof Feather>['color']; size: number };

function tabIcon(name: keyof typeof Feather.glyphMap) {
  return function TabIcon({ color, size }: IconProps) {
    return <Feather name={name} color={color} size={size} />;
  };
}

export function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{ title: 'Home', headerShown: false, tabBarIcon: tabIcon('home') }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesNavigator}
        options={{ headerShown: false, tabBarIcon: tabIcon('heart') }}
      />
      <Tab.Screen
        name="Converter"
        component={ConverterScreen}
        options={{ title: 'Currency', tabBarIcon: tabIcon('repeat') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: tabIcon('user') }}
      />
    </Tab.Navigator>
  );
}
