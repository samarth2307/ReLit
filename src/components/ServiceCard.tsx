// src/components/ServiceCard.tsx
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

interface ServiceCardProps {
  title: string;
  description: string;
  onPress: () => void;
}

export function ServiceCard({ title, description, onPress }: ServiceCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.dot} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.textPrimary,
    marginBottom: 12,
  },
  title: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.textPrimary, marginBottom: 8 },
  description: { fontFamily: 'Inter_400Regular', fontSize: 13, color: Colors.textMuted, lineHeight: 20 },
});
