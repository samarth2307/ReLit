// app/(tabs)/index.tsx
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeroSection } from '../../src/components/HeroSection';
import { InstitutionLogos } from '../../src/components/InstitutionLogos';
import { StatBar } from '../../src/components/StatBar';
import { ClinicalBreadthGrid } from '../../src/components/ClinicalBreadthGrid';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { Colors } from '../../src/constants/colors';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <HeroSection onCTAPress={() => router.push('/inquiry')} />
      <InstitutionLogos />
      <StatBar />
      <SectionHeader label="Scope of Research" heading="Clinical & Academic Breadth" />
      <ClinicalBreadthGrid />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
});
