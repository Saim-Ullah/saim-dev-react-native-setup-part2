import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?\d{10,15}$/;

// Keeps only digits and inserts the slashes while the user types: DD/MM/YYYY
function autoFormatDob(input) {
  const digits = input.replace(/\D/g, '').slice(0, 8);
  const chunks = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)];
  return chunks.filter(Boolean).join('/');
}

// Rejects wrong formats, non-existing dates (like 31/02/2004) and future dates
function isRealDob(value) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
    return false;
  }
  const [dd, mm, yyyy] = value.split('/').map(Number);
  const parsed = new Date(yyyy, mm - 1, dd);
  return (
    yyyy >= 1900 &&
    parsed <= new Date() &&
    parsed.getDate() === dd &&
    parsed.getMonth() === mm - 1
  );
}

export default function SignUpScreen({ onRegister, onGoToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleRegister = () => {
    const account = {
      fullName: name.trim(),
      email: email.trim(),
      password,
      dob: birthDate,
      phone: phone.replace(/[\s-]/g, ''),
    };

    if (
      !account.fullName ||
      !account.email ||
      !account.dob ||
      !account.phone ||
      !password.trim()
    ) {
      Alert.alert('Incomplete form', 'All fields are required.');
      return;
    }
    if (!EMAIL_REGEX.test(account.email)) {
      Alert.alert('Email not valid', 'Use a format like name@example.com');
      return;
    }
    if (!isRealDob(account.dob)) {
      Alert.alert('Date not valid', 'Enter an existing date as DD/MM/YYYY.');
      return;
    }
    if (!PHONE_REGEX.test(account.phone)) {
      Alert.alert('Phone not valid', 'The phone number needs 10 to 15 digits.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password too short', 'Use 6 or more characters.');
      return;
    }

    onRegister(account);
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.backButton} onPress={onGoToLogin} hitSlop={12}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </Pressable>

        <Text style={styles.heading}>Sign up</Text>
        <Text style={styles.subtitle}>Make a new account to get started!</Text>

        <CustomInput
          label="Full Name"
          placeholder="Type your full name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <CustomInput
          label="Email"
          placeholder="Type your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <CustomInput
          label="Birth of date"
          placeholder="DD/MM/YYYY"
          value={birthDate}
          onChangeText={(text) => setBirthDate(autoFormatDob(text))}
          keyboardType="number-pad"
          rightIcon="calendar-outline"
          onRightIconPress={() =>
            Alert.alert('Birth date', 'Enter the day, month and year as DD/MM/YYYY.')
          }
        />
        <CustomInput
          label="Phone Number"
          placeholder="03001234567"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <CustomInput
          label="Set Password"
          placeholder="Minimum 6 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!passwordVisible}
          autoCapitalize="none"
          rightIcon={passwordVisible ? 'eye-outline' : 'eye-off-outline'}
          onRightIconPress={() => setPasswordVisible(!passwordVisible)}
        />

        <View style={styles.buttonWrapper}>
          <CustomButton title="Register" onPress={handleRegister} />
        </View>

        <Text style={styles.footer}>
          Have an account already?{' '}
          <Text style={styles.link} onPress={onGoToLogin}>
            Login
          </Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 32,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  buttonWrapper: {
    marginTop: 8,
  },
  footer: {
    marginTop: 24,
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
  },
  link: {
    color: '#2F6FED',
    fontWeight: '700',
  },
});
