// src/components/InstitutionLogos.tsx
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { INSTITUTION_NAMES } from '../constants/content';
import { Colors } from '../constants/colors';

export function InstitutionLogos() {
  // Duplicate array to create infinite scroll illusion
  const names = [...INSTITUTION_NAMES, ...INSTITUTION_NAMES];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Trusted by physicians, researchers and students at</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.strip}
      >
        {names.map((name, i) => (
          <View key={i} style={styles.badge}>
            <Text style={styles.badgeText}>{name}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 40 },
  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 16,
    textAlign: 'center',
  },
  strip: { paddingHorizontal: 4, gap: 10, alignItems: 'center' },
  badge: {
    backgroundColor: Colors.surface,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  badgeText: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: Colors.textPrimary },
});
