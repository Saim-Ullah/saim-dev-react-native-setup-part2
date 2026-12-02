import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';

export default function App() {
  const [accounts, setAccounts] = useState([]);
  const [activeScreen, setActiveScreen] = useState('signup');

  const getAccount = (email) =>
    accounts.find((acc) => acc.email.toLowerCase() === email.toLowerCase());

  const registerAccount = (account) => {
    if (getAccount(account.email)) {
      Alert.alert('Account exists', 'This email is already registered.');
      return;
    }
    setAccounts((prev) => [...prev, account]);
    setActiveScreen('login');
  };

  const loginAccount = (email, password) => {
    const account = getAccount(email);
    if (account && account.password === password) {
      Alert.alert('Welcome', `Login successful, ${account.fullName}!`);
    } else {
      Alert.alert('Login failed', 'Email or password is incorrect.');
    }
  };

  return (
    <View style={styles.root}>
      {activeScreen === 'signup' ? (
        <SignUpScreen
          onRegister={registerAccount}
          onGoToLogin={() => setActiveScreen('login')}
        />
      ) : (
        <LoginScreen
          onLogin={loginAccount}
          onGoToSignUp={() => setActiveScreen('signup')}
        />
      )}
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
