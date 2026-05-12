// src/components/InstitutionLogos.tsx
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

const LOGOS = [
  require('../../assets/images/1.png'),
  require('../../assets/images/2.webp'),
  require('../../assets/images/3.png'),
];

export function InstitutionLogos() {
  // Duplicate to create infinite scroll illusion
  const logos = [...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Trusted by physicians, researchers and students at</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.strip}
      >
        {logos.map((source, i) => (
          <View key={i} style={styles.badge}>
            <Image source={source} style={styles.logo} resizeMode="contain" />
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
  strip: { paddingHorizontal: 4, gap: 16, alignItems: 'center' },
  badge: {
    backgroundColor: Colors.surface,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: { width: 100, height: 40 },
});
