// src/components/ui/SectionHeader.tsx
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface SectionHeaderProps {
  label: string;
  heading: string;
  subtext?: string;
}

export function SectionHeader({ label, heading, subtext }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.chip}>
        <Text style={styles.chipText}>{label}</Text>
      </View>
      <Text style={styles.heading}>{heading}</Text>
      {subtext ? <Text style={styles.subtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: { fontFamily: 'Inter_500Medium', fontSize: 12, color: Colors.textMuted },
  heading: { fontFamily: 'Inter_700Bold', fontSize: 28, color: Colors.textPrimary, lineHeight: 34 },
  subtext: { fontFamily: 'Inter_400Regular', fontSize: 15, color: Colors.textMuted, marginTop: 8, lineHeight: 22 },
});
