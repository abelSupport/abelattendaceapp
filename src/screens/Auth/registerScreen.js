import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { registerUser } from '../../api/auth';

const { width } = Dimensions.get('window');

export default function RegisterScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [form, setForm] = useState({
    name: '',
    userid: '',
    password: '',
    confirmPassword: '',
    role: 'Employee',
    respectiveTM: '',
    jobDescription: '',
    employeeID: '',
    jobLocation: '',
    otp: '',
  });

  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  /* ================= VALIDATION ================= */

  const validate = () => {
    let e = {};

    if (!form.name.trim()) e.name = 'Name required';
    if (!form.userid.trim()) e.userid = 'User ID required';
    if (form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirmPassword)
      e.confirmPassword = 'Passwords do not match';
    if (!form.employeeID) e.employeeID = 'Employee ID required';
    if (!form.jobLocation) e.jobLocation = 'Job location required';
    if (!form.respectiveTM) e.respectiveTM = 'Reporting manager required';
    if (!form.jobDescription) e.jobDescription = 'Job description required';

    if (otpSent && form.otp.length !== 6) e.otp = 'Invalid OTP';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const allFieldsFilled =
    form.name &&
    form.userid &&
    form.password &&
    form.confirmPassword &&
    form.employeeID &&
    form.jobLocation &&
    form.respectiveTM &&
    form.jobDescription;

  /* ================= OTP ================= */

  const sendOtp = () => {
    if (!validate()) return;
    setOtpSent(true);
    Alert.alert('OTP Sent', 'OTP sent successfully');
  };

  /* ================= REGISTER ================= */

  const verifyAndRegister = async () => {
    if (!validate()) return;

    setLoading(true);

    const payload = {
      name: form.name,
      userid: form.userid,
      password: form.password,
      role: form.role,
      respectiveTM: form.respectiveTM,
      profilePhoto: '',
      jobDescription: form.jobDescription,
      employeeID: form.employeeID,
      jobLocation: form.jobLocation,
    };

    try {
      const response = await registerUser(payload);

      if (response?.success) {
        Alert.alert('Success 🎉', 'Registration completed', [
          {
            text: 'Login',
            onPress: () => navigation.replace('Login'),
          },
        ]);
      } else {
        Alert.alert('Error ❌', response?.message || 'Registration failed');
      }
    } catch (err) {
      Alert.alert('Error ❌', 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <LinearGradient colors={['#469ce8ff', '#56e6edff']} style={styles.container}>
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.title}>Create Account</Text>

        <Input placeholder="Full Name" value={form.name}
          onChangeText={t => handleChange('name', t)} error={errors.name} />

        <Input placeholder="User ID" value={form.userid}
          onChangeText={t => handleChange('userid', t)} error={errors.userid} />

        <Input placeholder="Employee ID" value={form.employeeID}
          onChangeText={t => handleChange('employeeID', t)} error={errors.employeeID} />

        <Input placeholder="Job Location" value={form.jobLocation}
          onChangeText={t => handleChange('jobLocation', t)} error={errors.jobLocation} />

        <Input placeholder="Reporting Manager" value={form.respectiveTM}
          onChangeText={t => handleChange('respectiveTM', t)} error={errors.respectiveTM} />

        <Input placeholder="Job Description" value={form.jobDescription}
          onChangeText={t => handleChange('jobDescription', t)} error={errors.jobDescription} />

        <Input placeholder="Password" secureTextEntry value={form.password}
          onChangeText={t => handleChange('password', t)} error={errors.password} />

        <Input placeholder="Confirm Password" secureTextEntry
          value={form.confirmPassword}
          onChangeText={t => handleChange('confirmPassword', t)}
          error={errors.confirmPassword} />

        {otpSent && (
          <Input placeholder="Enter OTP" keyboardType="numeric"
            maxLength={6} value={form.otp}
            onChangeText={t => handleChange('otp', t)}
            error={errors.otp} />
        )}

        {/* {!otpSent ? (
          <PrimaryButton text="Send OTP"
            disabled={!allFieldsFilled}
            onPress={sendOtp} />
        ) : (
          <PrimaryButton
            text={loading ? 'Registering...' : 'Verify & Register'}
            disabled={loading}
            onPress={verifyAndRegister}
          />
        )} */}

           <PrimaryButton
            text={loading ? 'Registering...' : ' Register'}
            disabled={loading}
            onPress={verifyAndRegister}
          />
      </Animated.View>
    </LinearGradient>
  );
}

/* ================= INPUT ================= */

const Input = ({ error, ...props }) => (
  <>
    <TextInput {...props} style={styles.input} placeholderTextColor="#999" />
    {error && <Text style={styles.error}>{error}</Text>}
  </>
);

/* ================= BUTTON ================= */

const PrimaryButton = ({ text, disabled, onPress }) => (
  <TouchableOpacity activeOpacity={0.8} disabled={disabled} onPress={onPress}>
    <LinearGradient
      colors={disabled ? ['#94a3b8', '#94a3b8'] : ['#0c4679', '#23b4bc']}
      style={styles.button}>
      <Text style={styles.buttonText}>{text}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    width: width * 0.92,
    backgroundColor: '#ffffffee',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 16,
    color: '#0f172a',
  },
  input: {
    height: 48,
    backgroundColor: '#d4d5d7ff',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginTop: 10,
    color: '#0b0b0bff',
  },
  error: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 6,
  },
  button: {
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
