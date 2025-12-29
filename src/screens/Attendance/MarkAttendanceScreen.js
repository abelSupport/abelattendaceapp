import { Alert } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { markAttendanceAPI, markLogOffApi } from '../../api/attendance.api';
import { getDistanceFromLatLonInMeters } from '../../Utils/geofence';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OFFICE_LOCATION = {
    latitude: 28.6139,
    longitude: 77.2090,
};

const ALLOWED_RADIUS = 100; // meters

export const markAttendance = async (type = 'AUTO') => {
    try {
        // 🔒 Prevent double marking
        const today = new Date().toDateString();
        const lastMarked = await AsyncStorage.getItem('attendanceDate');

        if (lastMarked === today) {
            Alert.alert('Already Marked', 'Attendance already marked today');
            return { success: false };
        }

        // 1️⃣ Permission
        const permission = await request(
            PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
        );

        if (permission !== RESULTS.GRANTED) {
            Alert.alert('Permission Required', 'Location permission is required');
            return { success: false };
        }

        // 2️⃣ Get Location
        return new Promise((resolve) => {
            Geolocation.getCurrentPosition(
                async position => {
                    const { latitude, longitude } = position.coords;

                    const distance = getDistanceFromLatLonInMeters(
                        latitude,
                        longitude,
                        OFFICE_LOCATION.latitude,
                        OFFICE_LOCATION.longitude
                    );

                    // ❌ Outside boundary → ONLY HERE
                    if (distance > ALLOWED_RADIUS) {
                        Alert.alert('Outside Boundary ❌', 'You are not inside office area');
                        return resolve({ success: false });
                    }

                    // 3️⃣ Decide status
                    const hour = new Date().getHours();
                    let status = 'Present';

                    if (type === 'LEAVE') {
                        status = 'Leave';
                    } else if (hour >= 12 && hour < 17) {
                        status = 'HalfDay';
                    } else if (hour >= 17) {
                        status = 'Absent';
                    }

                    const payload = {
                        lat: latitude,
                        long: longitude,
                        status,
                        timestamp: new Date().toISOString(),
                    };

                    try {
                        await markAttendanceAPI(payload);

                        await AsyncStorage.setItem('attendanceDate', today);

                        Alert.alert('Success ✅', `Attendance marked as ${status}`);
                        resolve({ success: true });
                    } catch (err) {
                        if (err.response?.status === 400) {
                            Alert.alert('Already Marked', 'Attendance already submitted');
                        } else if (err.response?.status === 401) {
                            Alert.alert('Session Expired', 'Please login again');
                        } else {
                            Alert.alert('Error', 'Something went wrong');
                        }
                        resolve({ success: false });
                    }
                },
                error => {
                    Alert.alert('Error', error.message);
                    resolve({ success: false });
                },
                { enableHighAccuracy: true }
            );
        });
    } catch (e) {
        Alert.alert('Error', 'Attendance failed');
        return { success: false };
    }
};
export const markLogOffAttendance = async () => {
    return new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
            async position => {
                const { latitude, longitude } = position.coords;
                const reqBody = {
                    "lat": latitude,
                    "long": longitude
                }

                try {
                    await markLogOffApi(reqBody);
                    Alert.alert('Success ✅', 'Logged off successfully');
                    resolve(true);
                } catch (err) {
                    Alert.alert('Error ❌', 'Unable to log off');
                    reject(err);
                }
            },
            error => {
                Alert.alert('Location Error', error.message);
                reject(error);
            },
            { enableHighAccuracy: true }
        );
    });
};