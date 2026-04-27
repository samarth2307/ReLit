// src/components/HeroSection.tsx
import { View, Text, StyleSheet } from 'react-native';
import { Button } from './ui/Button';
import { Colors } from '../constants/colors';

interface HeroSectionProps {
  onCTAPress: () => void;
}

export function HeroSection({ onCTAPress }: HeroSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.chip}>
        <Text style={styles.chipText}>Precision Engineering for Science</Text>
      </View>
      <Text style={styles.heading}>
        Research{'\n'}
        <Text style={styles.italic}>Simplified.{'\n'}</Text>
        Impact Amplified.
      </Text>
      <Text style={styles.subtext}>
        Helping physicians, researchers, and students to advance from hypothesis to publication.
      </Text>
      <Button label="See your research published" onPress={onCTAPress} style={styles.btn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 24, paddingBottom: 40 },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: { fontFamily: 'Inter_500Medium', fontSize: 12, color: Colors.textMuted },
  heading: {
    fontFamily: 'Inter_700Bold',
    fontSize: 38,
    color: Colors.textPrimary,
    lineHeight: 46,
    marginBottom: 16,
  },
  italic: { fontStyle: 'italic' },
  subtext: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: Colors.textMuted,
    lineHeight: 22,
    marginBottom: 28,
  },
  btn: { alignSelf: 'flex-start' },
});
