import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// ---------------- AUTH SCREENS ----------------
import AuthSplashScreen from './Screens/AuthSplashScreen';
import AuthPhoneScreen from './Screens/AuthPhoneScreen';
import AuthOTPScreen from './Screens/AuthOTPScreen';
import AuthProfileSetupScreen from './Screens/AuthProfileSetupScreen';
import PermissionsScreen from './Screens/PermissionsScreen';

// ---------------- HOME / TAXI RANK / RIDE ----------------
import HomeScreen from './Screens/HomeScreen';
import RankListScreen from './Screens/RankListScreen';
import RankDetailsScreen from './Screens/RankDetailsScreen';
import RankQueueStatusScreen from './Screens/RankQueueStatusScreen';
import RankQueueScreen from './Screens/RankQueueScreen';
import RankBoardingScreen from './Screens/RankBoardingScreen';

import RideSearchDestinationScreen from './Screens/RideSearchDestinationScreen';
import RideOptionsScreen from './Screens/RideOptionsScreen';
import RideMatchScreen from './Screens/RideMatchScreen';
import RideDriverComingScreen from './Screens/RideDriverComingScreen';
import RideInTripScreen from './Screens/RideInTripScreen';
import RideTripCompleteScreen from './Screens/RideTripCompleteScreen';
import ScheduledRidesScreen from './Screens/ScheduledRidesScreen';
import FetchToRankScreen from './Screens/FetchToRankScreen';

// ---------------- HISTORY ----------------
import HistoryTripListScreen from './Screens/HistoryTripListScreen';
import HistoryTripReceiptScreen from './Screens/HistoryTripReceiptScreen';
import HistoryLostAndFoundScreen from './Screens/HistoryLostAndFoundScreen';

// ---------------- PROFILE / SUPPORT ----------------
import ProfileMainScreen from './Screens/ProfileMainScreen';
import ProfilePaymentMethodsScreen from './Screens/ProfilePaymentMethodsScreen';
import ProfileEmergencyContactsScreen from './Screens/ProfileEmergencyContactsScreen';
import ProfileSettingsScreen from './Screens/ProfileSettingsScreen';
import ProfileNotificationsScreen from './Screens/ProfileNotificationsScreen';
import ProfileHelpCenterScreen from './Screens/ProfileHelpCenterScreen';

import SupportHomeScreen from './Screens/SupportHomeScreen';
import SupportFAQScreen from './Screens/SupportFAQScreen';
import SupportReportProblemScreen from './Screens/SupportReportProblemScreen';
import SupportLiveChatScreen from './Screens/SupportLiveChatScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function AppNavigation() {

  // ---------------- HOME STACK ----------------
  const HomeStackScreen = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      {/* Ride Flow */}
      <Stack.Screen name="RideSearchDestinationScreen" component={RideSearchDestinationScreen} />
      <Stack.Screen name="RideOptionsScreen" component={RideOptionsScreen} />
      <Stack.Screen name="RideMatchScreen" component={RideMatchScreen} />
      <Stack.Screen name="RideDriverComingScreen" component={RideDriverComingScreen} />
      <Stack.Screen name="RideInTripScreen" component={RideInTripScreen} />
      <Stack.Screen name="RideTripCompleteScreen" component={RideTripCompleteScreen} />
      {/* Taxi Rank Flow */}
      <Stack.Screen name="RankListScreen" component={RankListScreen} />
      <Stack.Screen name="RankDetailsScreen" component={RankDetailsScreen} />
      <Stack.Screen name="RankQueueStatusScreen" component={RankQueueStatusScreen} />
      <Stack.Screen name="RankQueueScreen" component={RankQueueScreen} />
      <Stack.Screen name="RankBoardingScreen" component={RankBoardingScreen} />
      {/* Scheduled & Fetch Rides */}
      <Stack.Screen name="ScheduledRidesScreen" component={ScheduledRidesScreen} />
      <Stack.Screen name="FetchToRankScreen" component={FetchToRankScreen} />
    </Stack.Navigator>
  );

  // ---------------- HISTORY STACK ----------------
  const HistoryStackScreen = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HistoryTripListScreen" component={HistoryTripListScreen} />
      <Stack.Screen name="HistoryTripReceiptScreen" component={HistoryTripReceiptScreen} />
      <Stack.Screen name="HistoryLostAndFoundScreen" component={HistoryLostAndFoundScreen} />
    </Stack.Navigator>
  );

  // ---------------- PROFILE STACK ----------------
  const ProfileStackScreen = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMainScreen" component={ProfileMainScreen} />
      <Stack.Screen name="ProfilePaymentMethodsScreen" component={ProfilePaymentMethodsScreen} />
      <Stack.Screen name="ProfileEmergencyContactsScreen" component={ProfileEmergencyContactsScreen} />
      <Stack.Screen name="ProfileSettingsScreen" component={ProfileSettingsScreen} />
      <Stack.Screen name="ProfileNotificationsScreen" component={ProfileNotificationsScreen} />
      <Stack.Screen name="ProfileHelpCenterScreen" component={ProfileHelpCenterScreen} />
      {/* Support */}
      <Stack.Screen name="SupportHomeScreen" component={SupportHomeScreen} />
      <Stack.Screen name="SupportFAQScreen" component={SupportFAQScreen} />
      <Stack.Screen name="SupportReportProblemScreen" component={SupportReportProblemScreen} />
      <Stack.Screen name="SupportLiveChatScreen" component={SupportLiveChatScreen} />
    </Stack.Navigator>
  );

  // ---------------- MAIN TABS ----------------
  const MainTabs = () => (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#FFD12A',
        tabBarInactiveTintColor: '#1E1E1E',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') iconName = 'home';
          else if (route.name === 'HistoryTab') iconName = 'time';
          else if (route.name === 'ProfileTab') iconName = 'person';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="HistoryTab" component={HistoryStackScreen} options={{ title: 'History' }} />
      <Tab.Screen name="ProfileTab" component={ProfileStackScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );

  // ---------------- APP NAVIGATION ----------------
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="AuthSplashScreen">
        {/* Auth Flow */}
        <Stack.Screen name="AuthSplashScreen" component={AuthSplashScreen} />
        <Stack.Screen name="AuthPhoneScreen" component={AuthPhoneScreen} />
        <Stack.Screen name="AuthOTPScreen" component={AuthOTPScreen} />
        <Stack.Screen name="AuthProfileSetupScreen" component={AuthProfileSetupScreen} />
        <Stack.Screen name="PermissionsScreen" component={PermissionsScreen} />
        {/* Main App */}
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
