// src/components/ClinicalBreadthGrid.tsx
import { View, Text, StyleSheet } from 'react-native';
import { CLINICAL_BREADTH } from '../constants/content';
import { Colors } from '../constants/colors';

const CELLS = [
  { title: 'Study Types', items: CLINICAL_BREADTH.studyTypes },
  { title: 'Study Design', items: CLINICAL_BREADTH.studyDesign },
  { title: 'Data Types', items: CLINICAL_BREADTH.dataTypes },
  { title: 'Statistical Support', items: CLINICAL_BREADTH.statisticalSupport },
] as const;

export function ClinicalBreadthGrid() {
  return (
    <View style={styles.grid}>
      {CELLS.map((cell, i) => (
        <View key={i} style={styles.cell}>
          <Text style={styles.cellTitle}>{cell.title}</Text>
          {cell.items.map((item, j) => (
            <Text key={j} style={styles.item}>
              • {item}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 40 },
  cell: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cellTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  item: { fontFamily: 'Inter_400Regular', fontSize: 12, color: Colors.textMuted, lineHeight: 20 },
});
