// app/(tabs)/about.tsx
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PhilosophySection } from '../../src/components/PhilosophySection';
import { Button } from '../../src/components/ui/Button';
import { Colors } from '../../src/constants/colors';

export default function AboutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <PhilosophySection />
      <View style={styles.ctaBanner}>
        <Text style={styles.ctaHeading}>Ready to advance your research?</Text>
        <Text style={styles.ctaSub}>
          Join over 500+ professionals in their journey to indexed publication.
        </Text>
        <Button label="Contact Us" onPress={() => router.push('/inquiry')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  ctaBanner: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ctaHeading: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  ctaSub: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 20,
    marginBottom: 20,
  },
});
