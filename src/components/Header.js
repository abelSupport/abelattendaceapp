import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function AppHeader({ title = '', showBack = false, onMenu }) {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      {showBack ? (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/icon/left-chevron.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={onMenu}>
          {/* <Image
            source={require('../assets/icon/stack.png')}
            style={styles.icon}
          /> */}
        </TouchableOpacity>
      )}

      {/* ALWAYS inside Text */}
      <Text style={styles.title}>{String(title)}</Text>

      <View style={{ width: 25 }} />
    </View>
  );
}


const styles = StyleSheet.create({
  header: {
    height: 65,
    backgroundColor: '#0c5964ff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingTop:25,
    elevation: 6,
  },
  title: {
    color: '#fff',
    fontSize: 18,
   
    fontWeight: 'bold',
  },
     icon: {
    width: 25,
    height: 25,
    //color:'white',
    //  padding:15,
    resizeMode: 'contain',
  },
});
