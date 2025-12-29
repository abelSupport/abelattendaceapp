import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ENV } from '../config/env';

//const BASE_URL = 'http://74.225.16.54:3000/api';

export const markAttendanceApi = async (requestData) => {
    console.log("mark attendence api call",token)
  const rawToken = await AsyncStorage.getItem('token');
  const token = rawToken?.replace(/"/g, ''); // ✅ FIX
   console.log("mark attendence api call",`Bearer ${token}`)

  if (!token) {
    throw new Error('User not logged in');
  }

  const response = await axios.post(
    `${ENV.BASE_URL}/attendance/present`,requestData,   
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );
console.log(response,"axios response")
  return response.data;
};
export const markLogOffApi = async (requestData) => {
   const rawToken = await AsyncStorage.getItem('token');
  const token = rawToken?.replace(/"/g, ''); // ✅ FIX
  

  if (!token) {
    throw new Error('User not logged in');
  }

  const response = await axios.post(
    `${ENV.BASE_URL}/attendance/logoff`,requestData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data;
};

export const todaysAttendanceAPI = async (requestData) => {
  const rawToken = await AsyncStorage.getItem('token');
  const token = rawToken?.replace(/"/g, ''); // ✅ FIX

  if (!token) {
    throw new Error('User not logged in');
  }

  const response = await axios.get(
    `${ENV.BASE_URL}/attendance/todayByUser`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data;
};

export const monthlysAttendanceAPI = async (requestData) => {
 const rawToken = await AsyncStorage.getItem('token');
  const token = rawToken?.replace(/"/g, ''); // ✅ FIX

  if (!token) {
    throw new Error('User not logged in');
  }

  const response = await axios.get(
    `${ENV.BASE_URL}/attendance/countAttendanceByUser`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data;
};


export const getAllAttendancesByUserAPI = async (requestData) => {
 const rawToken = await AsyncStorage.getItem('token');
  const token = rawToken?.replace(/"/g, ''); // ✅ FIX

  if (!token) {
    throw new Error('User not logged in');
  }

  const response = await axios.get(
    `${ENV.BASE_URL}/attendance/getAllAttendancesByUser`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data;
};