import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from '../navigations/AuthNavigator';
import TabNavigator from '../navigations/tabNavigator';
import MarkAttendanceScreen from '../screens/Attendance/MarkAttendanceScreen'

const Stack = createNativeStackNavigator();

export default function AppNavigator({ isLoggedIn, setIsLoggedIn }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen name="Auth">
          {props => (
            <AuthNavigator
              {...props}
              setIsLoggedIn={setIsLoggedIn}
            />
          )}
        </Stack.Screen>
      ) : (
        <Stack.Screen name="Main">
          {props => (
            <TabNavigator
              {...props}
              setIsLoggedIn={setIsLoggedIn}
            />
          )}
        </Stack.Screen>
      )}
      {/* <Stack.Screen name="MarkAttendance" component={MarkAttendanceScreen}/> */}
    </Stack.Navigator>
  );
}
