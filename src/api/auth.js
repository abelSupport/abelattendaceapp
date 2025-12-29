import apiClient from '../api/client.api';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * LOGIN
 */
export const loginUser = async (userid, password, deviceId) => {
    const obj = {
        userid: userid.trim(),
        password: password.trim(),
        deviceID: deviceId
    }

    try {
        console.log(obj,"object is passing")
        const response = await apiClient.post('/auth/login',JSON.stringify(obj));

        const  user  = response.data;
        const token = response.data.token
       console.log(token,"user....>>>")
        // Save token
        await AsyncStorage.setItem('token', JSON.stringify(token));
        await AsyncStorage.setItem('user', JSON.stringify(user.user));

        return { success: true, user };
    } catch (error) {
        console.log(error,"error")
        return {
            success: false,
            message:
                error.response?.data?.message ||
                'Invalid credentials',
        };
    }
};

/**
 * FORGOT PASSWORD
 */
export const forgotPassword = async (email) => {
    try {
        await apiClient.post('/auth/forgot-password', { email });
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message:
                error.response?.data?.message ||
                'Something went wrong',
        };
    }
};

/**
 * LOGOUT
 */
export const logoutUser = async () => {

    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
};

/* REGISTER */
export const registerUser = async payload => {
  try {
    const res = await api.post('/auth/register', payload);
    return res.data;
  } catch (error) {
    if (error.response) {
      return {
        success: false,
        message: error.response.data?.message || 'Registration failed',
      };
    }
    return {
      success: false,
      message: 'Network error',
    };
  }
};