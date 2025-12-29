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

const { width } = Dimensions.get('window');

export default function RegisterScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [form, setForm] = useState({
    username: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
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

    if (!form.username.trim()) e.username = 'Username required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Invalid mobile number';
    if (form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirmPassword)
      e.confirmPassword = 'Passwords do not match';
    if (otpSent && form.otp.length !== 6) e.otp = 'Enter valid OTP';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const allFieldsFilled =
    form.username &&
    form.email &&
    form.mobile &&
    form.password &&
    form.confirmPassword;

  /* ================= OTP HANDLERS ================= */

  const sendOtp = () => {
    if (!validate()) return;
    setOtpSent(true);
    Alert.alert('OTP Sent', 'OTP sent to email & mobile');
  };

  const verifyAndRegister = () => {
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success 🎉', 'Registration completed successfully');
    }, 1500);
  };

  /* ================= UI ================= */

  return (
    <LinearGradient colors={['#0c4679', '#23b4bc']} style={styles.container}>
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.title}>Create Account</Text>

        <Input
          placeholder="Username"
          value={form.username}
          onChangeText={t => handleChange('username', t)}
          error={errors.username}
        />

        <Input
          placeholder="Email"
          keyboardType="email-address"
          value={form.email}
          onChangeText={t => handleChange('email', t)}
          error={errors.email}
        />

        <Input
          placeholder="Mobile Number"
          keyboardType="numeric"
          maxLength={10}
          value={form.mobile}
          onChangeText={t => handleChange('mobile', t)}
          error={errors.mobile}
        />

        <Input
          placeholder="Password"
          secureTextEntry
          value={form.password}
          onChangeText={t => handleChange('password', t)}
          error={errors.password}
        />

        <Input
          placeholder="Confirm Password"
          secureTextEntry
          value={form.confirmPassword}
          onChangeText={t => handleChange('confirmPassword', t)}
          error={errors.confirmPassword}
        />

        {otpSent && (
          <Input
            placeholder="Enter OTP"
            keyboardType="numeric"
            maxLength={6}
            value={form.otp}
            onChangeText={t => handleChange('otp', t)}
            error={errors.otp}
          />
        )}

        {!otpSent ? (
          <PrimaryButton
            text="Send OTP"
            disabled={!allFieldsFilled}
            onPress={sendOtp}
          />
        ) : (
          <>
            <PrimaryButton
              text={loading ? 'Registering...' : 'Verify & Register'}
              disabled={loading}
              onPress={verifyAndRegister}
            />

            <TouchableOpacity onPress={sendOtp}>
              <Text style={styles.resend}>Resend OTP</Text>
            </TouchableOpacity>
          </>
        )}
      </Animated.View>
    </LinearGradient>
  );
}

/* ================= REUSABLE INPUT ================= */

const Input = ({ error, ...props }) => (
  <>
    <TextInput {...props} style={styles.input} placeholderTextColor="#999" />
    {error && <Text style={styles.error}>{error}</Text>}
  </>
);

/* ================= BUTTON ================= */

const PrimaryButton = ({ text, disabled, onPress }) => (
  <TouchableOpacity
    activeOpacity={0.8}
    disabled={disabled}
    onPress={onPress}
  >
    <LinearGradient
      colors={disabled ? ['#94a3b8', '#94a3b8'] : ['#0c4679', '#23b4bc']}
      style={styles.button}
    >
      <Text style={styles.buttonText}>{text}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: width * 0.9,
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
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginTop: 10,
    color: '#000',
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

  resend: {
    textAlign: 'center',
    marginTop: 12,
    color: '#0c4679',
    fontWeight: '600',
  },
});
