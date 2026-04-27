// app/(auth)/sign-up.tsx
import { useState } from 'react';
import {
  Text, TextInput, StyleSheet, TouchableOpacity,
  Alert, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import { Colors } from '../../src/constants/colors';
import { Button } from '../../src/components/ui/Button';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setSubmitting(true);
    try {
      await signUp({ name, email, password });
    } catch {
      Alert.alert('Error', 'Sign up failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>ReSurge</Text>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.sub}>Join over 500+ researchers and physicians.</Text>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor={Colors.textMuted}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={Colors.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={Colors.textMuted}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Button label="Sign Up" onPress={handleSignUp} loading={submitting} style={styles.btn} />

        <TouchableOpacity onPress={() => router.push('/(auth)/sign-in')}>
          <Text style={styles.link}>
            Already have an account?{' '}
            <Text style={styles.linkBold}>Sign In</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { flexGrow: 1, padding: 28, justifyContent: 'center' },
  logo: { fontFamily: 'Inter_700Bold', fontSize: 22, color: Colors.textPrimary, marginBottom: 36 },
  heading: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.textPrimary, marginBottom: 8 },
  sub: { fontFamily: 'Inter_400Regular', fontSize: 15, color: Colors.textMuted, marginBottom: 32 },
  input: {
    borderWidth: 1, borderColor: Colors.border, borderRadius: 10,
    padding: 14, marginBottom: 14, fontFamily: 'Inter_400Regular',
    fontSize: 15, color: Colors.textPrimary, backgroundColor: Colors.surface,
  },
  btn: { marginTop: 8, marginBottom: 24 },
  link: { fontFamily: 'Inter_400Regular', fontSize: 14, color: Colors.textMuted, textAlign: 'center' },
  linkBold: { fontFamily: 'Inter_600SemiBold', color: Colors.textPrimary },
});
