import React, { useEffect } from 'react';
import { View, Text, StyleSheet,ImageBackground } from 'react-native';

export default function SplashScreen({ navigation }) {

  useEffect(() => {
    setTimeout(() => {
    //  navigation.replace('Login');
    }, 2000); // 2 seconds splash
  }, []);

  return (
    <View style={styles.container}>
        <ImageBackground
      source={require('../../assets/logo/able-splashscreen.png')}
      style={styles.container}
      resizeMode="cover"
    >
      {/* You can add logo/text here if needed */}
    </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
     backgroundColor: '#fcfdffff', // simple blue
    // justifyContent: 'center',
    // alignItems: 'center',
  //  width:500,
    height:'100%'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: '#ffffff',
  },
});

