import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/Auth/dashboardScreen';
import ProfileScreen from '../screens/Settings/ProfileScreen';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image

} from 'react-native';
import AttendanceHistoryScreen from '../screens/Attendance/AttendanceHistoryScreen'


const Tab = createBottomTabNavigator();

const icons = {
  Dashboard: require('../assets/icon/home.png'),
  Attendance: require('../assets/icon/immigration.png'),
  Profile: require('../assets/icon/profile.png'),
};

export default function TabNavigator({ setIsLoggedIn }) {
     {console.log(setIsLoggedIn,"whta is getting in tab")}
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused }) => (
        <Image
          source={icons[route.name]}
          style={{
            width: 22,
            height: 22,
            tintColor: focused ? '#1671a2ff' : '#9ca3af',
          }}
        />
      ),
    })}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Attendance" component={AttendanceHistoryScreen} />
      <Tab.Screen name="Profile">
        {props => <ProfileScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
