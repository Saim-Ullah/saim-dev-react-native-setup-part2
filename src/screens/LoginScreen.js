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

export default function LoginScreen({ onLogin, onGoToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert('Incomplete form', 'Please type both email and password.');
      return;
    }
    onLogin(email.trim(), password);
  };

  const notAvailableYet = () => Alert.alert('Not available', 'This feature is coming soon.');

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandRow}>
          <Ionicons name="cube" size={22} color="#2F6FED" />
          <Text style={styles.brandText}>SaimApp</Text>
        </View>

        <Text style={styles.heading}>Sign in to your Account</Text>
        <Text style={styles.subtitle}>Type your email and password to log in</Text>

        <CustomInput
          label="Email"
          placeholder="Type your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <CustomInput
          label="Password"
          placeholder="Type your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!passwordVisible}
          autoCapitalize="none"
          rightIcon={passwordVisible ? 'eye-outline' : 'eye-off-outline'}
          onRightIconPress={() => setPasswordVisible(!passwordVisible)}
        />

        <Pressable
          style={styles.forgotButton}
          hitSlop={8}
          onPress={() =>
            Alert.alert('Forgot Password', 'Resetting the password is not supported yet.')
          }
        >
          <Text style={styles.forgotText}>Forgot Password ?</Text>
        </Pressable>

        <CustomButton title="Log In" onPress={handleLogin} />

        <View style={styles.separatorRow}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>Or</Text>
          <View style={styles.separatorLine} />
        </View>

        <View style={styles.socialSpacing}>
          <CustomButton
            title="Continue with Google"
            variant="outline"
            icon={<Ionicons name="logo-google" size={18} color="#DB4437" />}
            onPress={notAvailableYet}
          />
        </View>
        <View style={styles.socialSpacing}>
          <CustomButton
            title="Continue with Facebook"
            variant="outline"
            icon={<Ionicons name="logo-facebook" size={18} color="#1877F2" />}
            onPress={notAvailableYet}
          />
        </View>

        <Text style={styles.footer}>
          New here?{' '}
          <Text style={styles.link} onPress={onGoToSignUp}>
            Sign Up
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
    paddingTop: 64,
    paddingBottom: 32,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  brandText: {
    marginLeft: 8,
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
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
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2F6FED',
  },
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  separatorText: {
    marginHorizontal: 12,
    fontSize: 13,
    color: '#6B7280',
  },
  socialSpacing: {
    marginBottom: 12,
  },
  footer: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
  },
  link: {
    color: '#2F6FED',
    fontWeight: '700',
  },
});
