// app/(auth)/sign-in.tsx
import { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity,
  Alert, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import { Colors } from '../../src/constants/colors';
import { Button } from '../../src/components/ui/Button';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setSubmitting(true);
    try {
      await signIn({ email, password });
    } catch {
      Alert.alert('Error', 'Sign in failed. Please try again.');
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
        <Text style={styles.heading}>Sign In</Text>
        <Text style={styles.sub}>Welcome back. Sign in to continue.</Text>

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

        <Button label="Sign In" onPress={handleSignIn} loading={submitting} style={styles.btn} />

        <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
          <Text style={styles.link}>
            Don't have an account?{' '}
            <Text style={styles.linkBold}>Sign Up</Text>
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
