// src/components/StatBar.tsx
import { View, Text, StyleSheet } from 'react-native';
import { STATS } from '../constants/content';
import { Colors } from '../constants/colors';

export function StatBar() {
  return (
    <View style={styles.container}>
      {STATS.map((stat, i) => (
        <View key={i} style={[styles.item, i < STATS.length - 1 && styles.rightBorder]}>
          <Text style={styles.value}>{stat.value}</Text>
          <Text style={styles.label}>{stat.label}</Text>
          <Text style={styles.sublabel}>{stat.sublabel}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    paddingVertical: 20,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  item: { flex: 1, alignItems: 'center', paddingHorizontal: 4 },
  rightBorder: { borderRightWidth: 1, borderRightColor: Colors.border },
  value: { fontFamily: 'Inter_700Bold', fontSize: 20, color: Colors.textPrimary, marginBottom: 4 },
  label: { fontFamily: 'Inter_500Medium', fontSize: 10, color: Colors.textMuted, textAlign: 'center' },
  sublabel: { fontFamily: 'Inter_400Regular', fontSize: 10, color: Colors.textMuted, textAlign: 'center' },
});
