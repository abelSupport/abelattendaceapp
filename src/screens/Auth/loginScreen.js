import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DeviceInfo from 'react-native-device-info';
import { loginUser } from '../../api/auth';

const { width } = Dimensions.get('window');

export default function LoginScreen({ navigation, setIsLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let valid = true;
    let newErrors = {};

    if (!username.trim()) {
      newErrors.username = 'Username is required';
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const onLogin = async () => {
    if (!validate()) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    try {
      // ✅ REAL DEVICE ID
      // const deviceId = await DeviceInfo.getUniqueId();
      const deviceID = 'DEVICE123'
      console.log(deviceID, "devicde ID")
      console.log(username, password)
      const result = await loginUser(username, password, deviceID);

      console.log('Login result:', result.success);

      if (result.success === true) {
        // console.log(result,"result")
        //  console.log(result.user.token,"token.....")
        //   console.log(JSON.stringify(result.user.user),"user detaisl")
        Alert.alert("Login sucssesfull")
        //navigation.navigate('Main')
        await AsyncStorage.setItem('userToken', result.user?.token);
        await AsyncStorage.setItem('userDetails', JSON.stringify(result?.user?.user));
        console.log(result.token, "token.....")
        console.log(JSON.stringify(result.user), "user detaisl")
        setIsLoggedIn(true); // 🔥 ROOT navigation control
      } else {
        Alert.alert('Login Failed', result?.message || 'Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../../assets/logo/Logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Employee Login</Text>

        {/* Username */}
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
        />
        {errors.username && <Text style={styles.error}>{errors.username}</Text>}

        {/* Password with Eye Icon */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor="#151515ff"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
          >
            {/* <Image
          source={require('../../assets/icon/search.png')}
          style={{width:20,height:20}}
          resizeMode="contain"
        /> */}

            <Image
              source={
                showPassword
                  ? require('../../assets/icon/search.png')
                  : require('../../assets/icon/hidden.png')
              }
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

       {/* Forgot password */}
<TouchableOpacity
  onPress={() => navigation.navigate('ForgotPassword')}
  style={styles.forgotWrapper}
>
  <Text style={styles.forgot}>Forgot Password?</Text>
</TouchableOpacity>

{/* Login Button */}
<TouchableOpacity onPress={onLogin} style={styles.loginBtnWrapper}>
  <LinearGradient
    colors={['#0c4679ff', '#23b4bcff']}
    style={styles.loginButton}
  >
    <Text style={styles.loginText}>LOGIN</Text>
  </LinearGradient>
</TouchableOpacity>

{/* Register */}
<TouchableOpacity
  onPress={() => navigation.navigate('Register')}
  style={styles.registerWrapper}
>
  <Text style={styles.registerText}>
    Don’t have an account? <Text style={styles.registerBold}>Register</Text>
  </Text>
</TouchableOpacity>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: width * 0.85,
    backgroundColor: 'rgba(216,212,212,0.95)',
    borderRadius: 16,
    padding: 20,
    elevation: 8,

  },

  logo: {
    width: 60,
    height: 60,
    alignSelf: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    height: 48,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 48,
    marginBottom: 10,
  },

  passwordInput: {
    flex: 1,
    color: 'black'
  },

  forgot: {
    color: '#007bff',
    textAlign: 'right',
    marginVertical: 10,
  },

  loginButton: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 5,
  },

  forgotWrapper: {
  alignSelf: 'flex-end',
  marginBottom: 10,
},

loginBtnWrapper: {
  width: '100%',
  marginTop: 10,
},

registerWrapper: {
  marginTop: 18,
  alignItems: 'center',
},

registerText: {
  color: '#0c4679',
  fontSize: 14,
},

registerBold: {
  fontWeight: 'bold',
},

});
