import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Animated,
  Image,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AppHeader from '../../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import {getAllAttendancesByUser} from '../../api/attendance.api';

const DATA = [
  { id: '1', date: '12 Dec 2025', status: 'Present' },
  { id: '2', date: '11 Dec 2025', status: 'Present' },
  { id: '3', date: '10 Dec 2025', status: 'Absent' },
];

export default function AttendanceHistoryScreen() {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
    loadgetAllAttendancesByUser();
  }, []);

  const loadgetAllAttendancesByUser = async () => {
    try {
      const res = await getAllAttendancesByUser();
      console.log(res, "month attendance response--->>")
      if (res) {
        console.log("condition---")
       
      
        console.log(res, "month status")

      }
    } catch (e) {
     Alert.alert("Somthing Went Wrong")
      console.log(e, 'No attendance yet');
    }
  };
  const renderItem = ({ item }) => {
    const isPresent = item.status === 'Present';

    return (
        
      <Animated.View
        style={[
          styles.card,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
       <Image
        source={
          isPresent
            ? require('../../assets/icon/absent.png') // your green check image
            : require('../../assets/icon/absence.png')  // your red cross image
        }
        style={styles.icon}
      />

        <View style={{ marginLeft: 12 }}>
          <Text style={styles.date}>{item.date}</Text>
          <Text
            style={[
              styles.status,
              { color: isPresent ? '#22c55e' : '#ef4444' },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
     
    <View style={styles.container}>
       <AppHeader title="Attendance History" showBack />

     

      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
    
  );
}
const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    paddingBottom:20

  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#1e293b',
  },
    icon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 14,
    borderRadius: 16,

    // Shadow (Android)
    elevation: 5,

    // Shadow (iOS)
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  status: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: '500',
  },
});
