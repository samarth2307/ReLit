// src/components/PhilosophySection.tsx
import { View, Text, StyleSheet } from 'react-native';
import { PHILOSOPHY } from '../constants/content';
import { Colors } from '../constants/colors';
import { SectionHeader } from './ui/SectionHeader';

export function PhilosophySection() {
  return (
    <View style={styles.container}>
      <SectionHeader label={PHILOSOPHY.label} heading={PHILOSOPHY.heading} />
      <Text style={styles.body}>{PHILOSOPHY.body}</Text>
      <View style={styles.quoteCard}>
        <Text style={styles.quote}>{PHILOSOPHY.quote}</Text>
        <Text style={styles.attribution}>— {PHILOSOPHY.attribution}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 32 },
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textMuted,
    lineHeight: 24,
    marginBottom: 24,
  },
  quoteCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 3,
    borderLeftColor: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quote: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textPrimary,
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: 12,
  },
  attribution: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: Colors.textMuted },
});
