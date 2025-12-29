import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AppHeader from '../../components/Header';
import { markAttendance } from '../../screens/Attendance/MarkAttendanceScreen';
import { markLogOffAttendance } from '../../screens/Attendance/MarkAttendanceScreen'
import { todaysAttendanceAPI, markLogOffApi, monthlysAttendanceAPI } from '../../api/attendance.api'
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DashboardScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const [time, setTime] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [markedToday, setMarkedToday] = useState(false);

  const [todayStatus, setTodayStatus] = useState("");
  const [name, setName] = useState("");
  const [todayDate, setTodayDate] = useState(new Date);
  const [empID, setempID] = useState("");
  const [attendLocation, setAttendanceLocation] = useState("");
  const [logOffTime, setLogofftime] = useState("")
  const [role, setRole] = useState("");
  const [countPresent,setcountPresent] = useState("");
  const [countAbsent,setCountabsent]   = useState("");
  const  [countMonth, setCountMonth] = useState("");

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
    loadTodayAttendance();
    getuserDetails();
    loadMonthlyAttendance();
    // loadlogOffAttendanceDetails();
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getuserDetails = async () => {
    const userDetails = await AsyncStorage.getItem('user');
    const parseDetails = JSON.parse(userDetails)
    console.log(userDetails, "user details is getting");
    console.log(parseDetails, "Parse Details----->>>>")
    setName(parseDetails.userName);
    setRole(parseDetails.role)

  }

  const hours = time.getHours();
  const isMorning = hours < 12;
  const isAfternoon = hours >= 12 && hours < 17;

  const timeIcon = isMorning
    ? require('../../assets/icon/morning.png')
    : isAfternoon
      ? require('../../assets/icon/after-noon.png')
      : require('../../assets/icon/sunset.png');


  const handleMarkAttendance = async (status = 'Present') => {
    if (markedToday || loading) return;

    try {
      setLoading(true);

      const result = await markAttendance(status);

      if (result === true) {
        setMarkedToday(true);
      }

    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  const loadTodayAttendance = async () => {
    try {
      const res = await todaysAttendanceAPI();
      console.log(res, "today attendance response--->>")
      if (res.data) {
        console.log("condition---")
        setTodayStatus(res?.data?.status);
        // setName(res.name)
        //  setempID(res.empID)
        // setAttendanceLocation(res.location)
        setTodayDate(res?.data.date)
        console.log(res.data, "todya status")

      }
    } catch (e) {

      console.log(e, 'No attendance yet');
    }
  };

  const loadMonthlyAttendance = async () => {
    try {
      const res = await monthlysAttendanceAPI();
      console.log(res, "month attendance response--->>")
      if (res) {
        console.log("condition---")
        setcountPresent(res?.present);
        setCountabsent(res?.absent);
        setCountMonth(res?.month)
      
        console.log(res.data, "month status")

      }
    } catch (e) {

      console.log(e, 'No attendance yet');
    }
  };
  const formatDateTime = (isoString) => {
    const todayDate = new Date(isoString);

    return todayDate.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };
  const handleLogOff = async () => {
    await markLogOffAttendance();
  };


  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Dashboard" showBack={false} />

      <ScrollView contentContainerStyle={styles.scroll}>

        {/* 🔵 TOP CARD */}
        <LinearGradient colors={['#0c4179ff', '#23b4bc']} style={styles.topCard}>

          {/* Time */}
          <View>
            <Text style={styles.timeText}>
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Text style={styles.dateText}>
              {time.toDateString()}
            </Text>
          </View>

          {/* Profile */}
          <View style={styles.profileRow}>
            <Image source={timeIcon} style={styles.timeIcon} />

            <Image
              source={{ uri: 'https://i.pravatar.cc/150' }}
              style={styles.avatar}
            />

            <View>
              <Text style={styles.empName}>{name}</Text>
              <Text style={styles.empId}>{role}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* 🟢 STATUS CARD */}
        <Animated.View
          style={[
            styles.statusCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.statusLabel}>Today Status</Text>
          <Text style={styles.statusText}>{todayStatus}</Text>
          <Text style={styles.statusText1}>{formatDateTime(todayDate)}</Text>
          <Text style={styles.statusText1}>MHO Mumbai</Text>
        </Animated.View>

        {/* 🔘 MARK ATTENDANCE */}
        {/* 🔘 ACTION BUTTONS */}
        <View style={styles.actionRow}>

          {/* PRESENT */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionBtn}
            disabled={markedToday || loading}
            onPress={() => handleMarkAttendance('PRESENT')}
          >
            <LinearGradient
              colors={['#b6f6ccff', '#9af1baff']}
              style={styles.actionGradient}
            >
              <Image
                source={require('../../assets/icon/fingerprint.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Mark Present</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* LEAVE */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionBtn}
            onPress={() => handleMarkAttendance('LEAVE')}
          >
            <LinearGradient
              colors={['#edc57eff', '#f3cea5ff']}
              style={styles.actionGradient}
            >
              <Image
                source={require('../../assets/icon/leave.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Mark Leave</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* ABSENT */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionBtn}
            onPress={() => handleMarkAttendance('ABSENT')}
          >
            <LinearGradient
              colors={['#f69494ff', '#f2c1c1ff']}
              style={styles.actionGradient}
            >
              <Image
                source={require('../../assets/icon/absent.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Mark Absent</Text>
            </LinearGradient>
          </TouchableOpacity>

        </View>


        {/* 📊 STATS */}

          <Text style={styles.statValue}>Month: {countMonth}</Text>
          
        <View style={styles.row}>
        
          <LinearGradient colors={['#fdfffeff', '#f1f4f2ff']} style={styles.statCard}>
            <Text style={styles.statValue}>{countPresent}</Text>
            <Text style={styles.statLabel}>Present</Text>
          </LinearGradient>

          <LinearGradient colors={['#fff9f9ff', '#fbfafaff']} style={styles.statCard}>
            <Text style={styles.statValue}>{countAbsent}</Text>
            <Text style={styles.statLabel}>Absent</Text>
          </LinearGradient>

          <LinearGradient colors={['#fcfcfeff', '#fbfbfdff']} style={styles.statCard}>
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Leave</Text>
          </LinearGradient>
        </View>

        <View style={styles.logoffContainer}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.logoffBtn}
            disabled={markedToday || loading}
            onPress={handleLogOff}
          >
            <LinearGradient
              colors={['#f18a8aff', '#dc2929ff']}
              style={styles.logoffGradient}
            >
              <Image
                source={require('../../assets/icon/fingerprint.png')}
                style={styles.logoffIcon}
              />

              <Text style={styles.logoffText}>Log Off</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>


      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f8' },
  scroll: { padding: 16 },

  topCard: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 6,
    marginBottom: 16,
  },

  timeText: { color: '#fff', fontSize: 24, fontWeight: '700' },
  dateText: { color: '#e5e7eb', fontSize: 13 },

  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  timeIcon: { width: 26, height: 26 },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#fff',
  },

  empName: { color: '#fff', fontWeight: '700' },
  empId: { color: '#d1fae5', fontSize: 12 },

  statusCard: {
    backgroundColor: '#ecfdf5',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
  },
  statusCard2: {
    // backgroundColor: '#ecfdf5',
    borderRadius: 10,
    //padding: 18,
    width: 150,
    height: 100,
    alignItems: 'center',
    marginTop: 30,
    elevation: 2,

  },
  statusLabel: { color: '#0b5a43ff', fontSize: 14 },
  statusText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#065f46',
    marginTop: 4
  },

  statusText1: {
    fontSize: 14,
    fontWeight: '800',
    color: '#032a1fff',
    marginTop: 4
  },

  markBtn: { marginBottom: 20, },
  markGradient: {
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  markText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  row: { flexDirection: 'row', justifyContent: 'space-between' },

  statCard: {
    width: '32%',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 20,
  },

  actionBtn: {
    width: '32%',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 5,
  },

  actionGradient: {
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 10,
  },

  actionIcon: {
    width: 36,
    height: 36,
    marginBottom: 8,
    resizeMode: 'contain',
  },

  actionText: {
    color: '#0c0c0cff',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
  },


  finger: {
    width: 35,
    height: 35,
    marginBottom: 6,
    // tintColor: '#fff',
  },
  logoffContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  logoffBtn: {
    width: '70%',
    borderRadius: 18,
    elevation: 6, // Android shadow
  },

  logoffGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 18,
    marginTop: 20,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  logoffIcon: {
    width: 26,
    height: 26,
    marginRight: 10,
    // tintColor: '#fff',
  },

  logoffText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },

  statValue: { fontSize: 20, fontWeight: '800' },
  statLabel: { marginTop: 4, color: '#374151' },
});
