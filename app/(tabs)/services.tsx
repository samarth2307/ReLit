// app/(tabs)/services.tsx
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { ServiceCard } from '../../src/components/ServiceCard';
import { SERVICES } from '../../src/constants/services';
import { Colors } from '../../src/constants/colors';

export default function ServicesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <SectionHeader
        label="Our Expertise"
        heading="Services"
        subtext="We provide the technical foundation for globally recognized advancement, ensuring every hypothesis reaches its peak potential."
      />
      {SERVICES.map((service) => (
        <ServiceCard
          key={service.id}
          title={service.title}
          description={service.description}
          onPress={() =>
            router.push({
              pathname: '/inquiry',
              params: { service: service.title },
            })
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
});
