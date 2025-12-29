import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigations/AppNavigator';
import SplashScreen from './src/screens/Auth/splashScreen';
import { PermissionsAndroid, Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthNavigator from './src/navigations/AuthNavigator'
import BootSplash from "react-native-bootsplash";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(null);

    const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'Attendance requires your location',
            buttonPositive: 'OK',
          },
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Permission denied', 'Location permission is required');
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  // Splash screen timeout
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
    BootSplash.hide({ fade: true });
  }, []);

  // Check login status
  useEffect(() => {
   // requestLocationPermission();
      const init = async () => {
         await requestLocationPermission(); // 👈 no error now
      const token = await AsyncStorage.getItem('userToken');
      setIsLoggedIn(!!token);
     // setShowSplash(false);
    };
    init();
   // requestLocationPermission()
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

 

 if (showSplash || isLoggedIn === null) {
    return <SplashScreen />;
  }


  return (
  
    <NavigationContainer>
      <AppNavigator isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        {/* <AuthNavigator  isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} /> */}

        
    </NavigationContainer>
  );
}


