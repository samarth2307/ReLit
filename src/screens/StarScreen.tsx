import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GlassCard from '@/components/GlassCard';
import { Colors, Gradients, Radius, Shadows, Spacing, Typography } from '@/constants/theme';

const STARRED_PAPERS = [
  { id: '1', title: 'CRISPR-Cas9 application in Cardiomyopathy Phase II', journal: 'Harvard Medical Journal', author: 'Dr. Elena Volkov', date: 'Mar 15, 2024', tag: 'Cardiology', tagColor: Colors.primary, tagBg: Colors.primaryLight, isFeatured: true },
  { id: '2', title: 'Neuroplasticity Mechanisms in Adult Post-Injury Recovery', journal: 'Cell', author: 'Prof. Marcus Webb', date: 'Mar 12, 2024', tag: 'Neuroscience', tagColor: Colors.secondary, tagBg: 'rgba(117,58,0,0.08)', isFeatured: false },
  { id: '3', title: "Deep Learning for Early Alzheimer's Detection: 6-Year Predictive Model", journal: 'Nature Neuroscience', author: 'Dr. Aiko Tanaka', date: 'Mar 8, 2024', tag: 'AI Medicine', tagColor: Colors.primary, tagBg: Colors.primaryLight, isFeatured: false },
  { id: '4', title: 'Global Oncology Statistics 2024: Trends and Treatment Outcomes', journal: 'The Lancet Oncology', author: 'Dr. James Okafor', date: 'Mar 3, 2024', tag: 'Oncology', tagColor: Colors.secondary, tagBg: 'rgba(117,58,0,0.08)', isFeatured: false },
  { id: '5', title: 'Quantum Sensing Applications in Real-Time Molecular Imaging', journal: 'Science', author: 'Dr. Priya Nair', date: 'Feb 28, 2024', tag: 'Imaging', tagColor: Colors.primary, tagBg: Colors.primaryLight, isFeatured: false },
];

const SORT_OPTIONS = ['Recent', 'Most Cited', 'Journal'];

function StarredPaperCard({ paper }: { paper: (typeof STARRED_PAPERS)[0] }) {
  return (
    <TouchableOpacity activeOpacity={0.88}>
      <GlassCard style={styles.paperCard}>
        <View style={styles.paperCardInner}>
          <View style={styles.paperCardTop}>
            <View style={[styles.tagPill, { backgroundColor: paper.tagBg }]}>
              <Text style={[styles.tagText, { color: paper.tagColor }]}>{paper.tag}</Text>
            </View>
            <TouchableOpacity style={styles.starBtn}>
              <Text style={[styles.starIcon, { color: Colors.primary }]}>★</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.paperTitle}>{paper.title}</Text>
          <View style={styles.paperMeta}>
            <Text style={styles.paperJournal}>{paper.journal}</Text>
            <Text style={styles.paperMetaSep}>·</Text>
            <Text style={styles.paperAuthor}>{paper.author}</Text>
          </View>
          <View style={styles.paperFooter}>
            <Text style={styles.paperDate}>{paper.date}</Text>
            <TouchableOpacity>
              <Text style={styles.readLink}>Read →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
}

function FeaturedStarCard({ paper }: { paper: (typeof STARRED_PAPERS)[0] }) {
  return (
    <TouchableOpacity activeOpacity={0.9}>
      <LinearGradient
        colors={Gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.featuredCard, Shadows.cardMd]}
      >
        <View style={styles.featuredDecor} />
        <View style={styles.featuredDecor2} />
        <View style={[styles.tagPill, { backgroundColor: 'rgba(255,255,255,0.2)', alignSelf: 'flex-start' }]}>
          <Text style={[styles.tagText, { color: Colors.white }]}>★ TOP PICK</Text>
        </View>
        <Text style={styles.featuredTitle}>{paper.title}</Text>
        <View style={styles.featuredMeta}>
          <Text style={styles.featuredJournal}>{paper.journal}</Text>
          <Text style={styles.featuredAuthor}>{paper.author}</Text>
        </View>
        <View style={styles.featuredFooter}>
          <Text style={styles.featuredDate}>{paper.date}</Text>
          <TouchableOpacity style={styles.featuredReadBtn}>
            <Text style={styles.featuredReadText}>Read Paper →</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export default function StarScreen() {
  const insets = useSafeAreaInsets();
  const [activeSort, setActiveSort] = useState(0);

  return (
    <View style={styles.root}>
      <View style={[StyleSheet.absoluteFillObject, { backgroundColor: Colors.background }]} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>SAVED</Text>
          <Text style={styles.pageTitle}>Starred Papers</Text>
          <Text style={styles.subtitle}>{STARRED_PAPERS.length} papers saved</Text>
        </View>
        <View style={styles.sortRow}>
          {SORT_OPTIONS.map((opt, i) => (
            <TouchableOpacity
              key={opt}
              onPress={() => setActiveSort(i)}
              style={[styles.sortChip, i === activeSort && styles.sortChipActive]}
              activeOpacity={0.7}
            >
              <Text style={[styles.sortChipText, i === activeSort && styles.sortChipTextActive]}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <FeaturedStarCard paper={STARRED_PAPERS[0]} />
        <View style={styles.statsRow}>
          {[{ value: '5', label: 'SAVED' }, { value: '3', label: 'JOURNALS' }, { value: '2.1k', label: 'AVG READS' }].map((stat) => (
            <GlassCard key={stat.label} style={styles.statCard} borderRadius={Radius.lg}>
              <View style={styles.statInner}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            </GlassCard>
          ))}
        </View>
        {STARRED_PAPERS.slice(1).map((paper) => (
          <StarredPaperCard key={paper.id} paper={paper} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.xl, gap: Spacing.xl },
  header: { gap: 4 },
  eyebrow: { ...Typography.label, color: Colors.primary, letterSpacing: 1.4 },
  pageTitle: { ...Typography.h1, color: Colors.textPrimary },
  subtitle: { ...Typography.body, color: Colors.textMuted },
  sortRow: { flexDirection: 'row', gap: Spacing.sm },
  sortChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.gray },
  sortChipActive: { backgroundColor: Colors.primary },
  sortChipText: { ...Typography.captionSm, color: Colors.textSecondary, fontFamily: 'Inter_600SemiBold' },
  sortChipTextActive: { color: Colors.white },
  featuredCard: { borderRadius: Radius.xl, padding: Spacing.xxl, gap: Spacing.md, overflow: 'hidden' },
  featuredDecor: { position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.08)' },
  featuredDecor2: { position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.05)' },
  featuredTitle: { ...Typography.h4, color: Colors.white, lineHeight: 26 },
  featuredMeta: { gap: 2 },
  featuredJournal: { ...Typography.captionSm, color: Colors.textWhiteDim, fontFamily: 'Inter_600SemiBold' },
  featuredAuthor: { ...Typography.bodySm, color: Colors.white, fontFamily: 'Inter_600SemiBold' },
  featuredFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.sm },
  featuredDate: { ...Typography.captionSm, color: Colors.textWhiteDim },
  featuredReadBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full },
  featuredReadText: { ...Typography.btnSm, color: Colors.white, fontSize: 13 },
  statsRow: { flexDirection: 'row', gap: Spacing.sm },
  statCard: { flex: 1, borderRadius: Radius.lg },
  statInner: { padding: 16, alignItems: 'center', gap: 2 },
  statValue: { ...Typography.metricLg, color: Colors.primary },
  statLabel: { ...Typography.labelSm, color: Colors.textMuted, fontSize: 9 },
  paperCard: { borderRadius: Radius.xl },
  paperCardInner: { padding: Spacing.xl, gap: Spacing.sm },
  paperCardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tagPill: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: Radius.full },
  tagText: { ...Typography.labelSm, letterSpacing: 0.3, fontSize: 10 },
  starBtn: { padding: 4 },
  starIcon: { fontSize: 18 },
  paperTitle: { ...Typography.body, color: Colors.textPrimary, fontFamily: 'Inter_600SemiBold', lineHeight: 22 },
  paperMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  paperJournal: { ...Typography.bodySm, color: Colors.primary, fontFamily: 'Inter_600SemiBold' },
  paperMetaSep: { ...Typography.bodySm, color: Colors.textMuted },
  paperAuthor: { ...Typography.bodySm, color: Colors.textSecondary },
  paperFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.xs },
  paperDate: { ...Typography.captionSm, color: Colors.textMuted },
  readLink: { ...Typography.captionSm, color: Colors.primary, fontFamily: 'Inter_600SemiBold' },
});
