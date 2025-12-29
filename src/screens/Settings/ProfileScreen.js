import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logoutUser } from '../../api/auth';

const { width, height } = Dimensions.get('window');


export default function ProfileScreen({setIsLoggedIn,navigation }) {
const [name,setName] = useState("");
const  [role,setRole] = useState("");
const  [empID,setempID] = useState("");

console.log(setIsLoggedIn,"is function")
const logout = async () => {
 await AsyncStorage.removeItem('userToken'); // ✅ clear token
  setIsLoggedIn(false); 
  console.log(setIsLoggedIn(false),"whta is happening")
  console.log("log out method is called....")
};
 useEffect(() => {
    getuserDetails();
    
  }, []);

 const getuserDetails = async () => {
    const userDetails = await AsyncStorage.getItem('user');
    const parseDetails = JSON.parse(userDetails)
    console.log(userDetails, "user details is getting");
    console.log(parseDetails, "Parse Details----->>>>")
    setName(parseDetails.userName);
    setRole(parseDetails.role)
    setempID(parseDetails.userid)

  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        
        {/* Profile Image */}
        <Image
          source={{
            uri: 'https://i.pravatar.cc/300', // dummy profile image
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>{name}</Text>
        <Text style={styles.detail}>Employee ID: {empID}</Text>
        <Text style={styles.detail}>Role:{role}</Text>

        {/* Gradient Logout Button */}
        <TouchableOpacity activeOpacity={0.8} style={styles.buttonWrapper} onPress={logout}>
          <LinearGradient
            colors={['#0c4679ff', '#23b4bcff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.logoutButton}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </LinearGradient>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width:  width* 0.85,
    backgroundColor: '#ffffffee', // slight transparency
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',

    // Android shadow
    elevation: 10,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#6366f1',
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },

  detail: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 6,
  },

  buttonWrapper: {
    width: '100%',
    marginTop: 25,
  },

  logoutButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
