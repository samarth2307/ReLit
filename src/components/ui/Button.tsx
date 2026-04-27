// src/components/ui/Button.tsx
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';

interface ButtonProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  style?: ViewStyle;
  variant?: 'primary' | 'outline';
}

export function Button({ label, onPress, loading = false, style, variant = 'primary' }: ButtonProps) {
  const isPrimary = variant === 'primary';
  return (
    <TouchableOpacity
      style={[styles.base, isPrimary ? styles.primary : styles.outline, style]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? Colors.buttonText : Colors.buttonBg} />
      ) : (
        <Text style={[styles.label, isPrimary ? styles.labelPrimary : styles.labelOutline]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: Colors.buttonBg },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.buttonBg },
  label: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  labelPrimary: { color: Colors.buttonText },
  labelOutline: { color: Colors.buttonBg },
});
