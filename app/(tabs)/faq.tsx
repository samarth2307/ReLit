// app/(tabs)/faq.tsx
import { ScrollView, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { FAQItem } from '../../src/components/FAQItem';
import { Button } from '../../src/components/ui/Button';
import { FAQ_ITEMS } from '../../src/constants/content';
import { Colors } from '../../src/constants/colors';

export default function FAQScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <SectionHeader label="Information" heading="Frequent Inquiries" />
      <View style={styles.list}>
        {FAQ_ITEMS.map((item) => (
          <FAQItem key={item.id} question={item.question} answer={item.answer} />
        ))}
      </View>
      <Button
        label="Contact Us"
        onPress={() => router.push('/inquiry')}
        style={styles.btn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  list: { marginBottom: 32 },
  btn: {},
});
