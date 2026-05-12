import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GlassCard from '@/components/GlassCard';
import ProgressBar from '@/components/ProgressBar';
import { Colors, Gradients, Radius, Shadows, Spacing, Typography } from '@/constants/theme';

const RESEARCH_CARDS = [
  { id: '1', title: 'Neuro-Plasticity Beta Phase', dataset: 'Primary Dataset: Synapse-V4', phase: 'PROCESSING INTELLIGENCE', progress: 84, progressColors: [Colors.primary, Colors.primaryMid] as [string, string], progressText: Colors.primary },
  { id: '2', title: 'Oncology Genomic Mapping', dataset: 'Sequential Analysis: CRISPR-X', phase: 'DISCOVERY PHASE', progress: 32, progressColors: [Colors.secondary, Colors.secondaryMid] as [string, string], progressText: Colors.secondary },
];

const BENTO_STATS = [
  { value: '12.4k', label: 'ACTIVE TRIALS', accent: false },
  { value: '0.03s', label: 'LATENCY', accent: true },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <View style={[StyleSheet.absoluteFillObject, styles.bgRadial1]} />
      <View style={[StyleSheet.absoluteFillObject, styles.bgRadial2]} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero Search ── */}
        <View style={styles.heroSection}>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>{`What's on your mind\ntoday?`}</Text>
            <Text style={styles.heroSubtitle}>Explore the boundaries of medical science</Text>
          </View>
          <View style={styles.searchWrapper}>
            <GlassCard style={styles.searchCard} borderRadius={Radius.full} intensity={25}>
              <View style={styles.searchInner}>
                <TextInput
                  placeholder="Search molecules, trials, or papers..."
                  placeholderTextColor={Colors.placeholder}
                  style={styles.searchInput}
                />
              </View>
            </GlassCard>
            <LinearGradient
              colors={Gradients.primary}
              style={[styles.searchBtn, Shadows.button]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.searchBtnIcon}>
                <View style={styles.searchCircle} />
                <View style={styles.searchLine} />
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* ── Research Intent CTA ── */}
        <TouchableOpacity activeOpacity={0.9}>
          <LinearGradient
            colors={Gradients.researcherCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.intentCard, Shadows.button]}
          >
            <View style={styles.intentLeft}>
              <Text style={styles.intentTitle}>Research Intent Form</Text>
              <Text style={styles.intentSub}>SUBMIT NEW PROTOCOL</Text>
            </View>
            <View style={styles.intentIconBg}>
              <View style={styles.intentArrow}>
                <View style={styles.arrowLine} />
                <View style={styles.arrowHead} />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* ── Track Your Researches ── */}
        <View style={styles.trackSection}>
          <View style={styles.trackHeader}>
            <Text style={styles.trackTitle}>Track Your Researches</Text>
            <View style={styles.liveTag}>
              <Text style={styles.liveText}>LIVE UPDATES</Text>
            </View>
          </View>
          <View style={styles.researchCards}>
            {RESEARCH_CARDS.map((card) => (
              <GlassCard key={card.id} style={styles.researchCard}>
                <View style={styles.researchCardInner}>
                  <View style={styles.researchCardTop}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.researchCardTitle}>{card.title}</Text>
                      <Text style={styles.researchCardDataset}>{card.dataset}</Text>
                    </View>
                    <View style={styles.researchCardIcon}>
                      <View style={styles.iconDot} />
                    </View>
                  </View>
                  <View style={styles.progressSection}>
                    <View style={styles.progressHeader}>
                      <Text style={styles.progressLabel}>{card.phase}</Text>
                      <Text style={[styles.progressPercent, { color: card.progressText }]}>{card.progress}%</Text>
                    </View>
                    <ProgressBar percent={card.progress} colors={card.progressColors} />
                  </View>
                </View>
              </GlassCard>
            ))}
          </View>
        </View>

        {/* ── Bento Stats ── */}
        <View style={styles.bentoGrid}>
          {BENTO_STATS.map((stat) => (
            <GlassCard key={stat.label} style={styles.bentoCard} borderRadius={Radius.xl}>
              <View style={styles.bentoCardInner}>
                <View style={styles.bentoIconRow}>
                  <View style={[styles.bentoDot, stat.accent && { backgroundColor: Colors.primary }]} />
                  <View style={[styles.bentoDot, { width: 14 }]} />
                  <View style={[styles.bentoDot, { width: 10 }]} />
                </View>
                <View>
                  <Text style={[styles.bentoValue, stat.accent && { color: Colors.primary }]}>{stat.value}</Text>
                  <Text style={styles.bentoLabel}>{stat.label}</Text>
                </View>
              </View>
            </GlassCard>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  bgRadial1: { top: 0, left: 0, width: '40%', height: '30%', backgroundColor: Colors.accentPink, borderBottomRightRadius: 300, opacity: 0.5 },
  bgRadial2: { bottom: 0, right: 0, width: '40%', height: '30%', backgroundColor: 'rgba(255,247,237,0.7)', borderTopLeftRadius: 300 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.xl, gap: Spacing.xxxl },

  // Hero
  heroSection: { gap: Spacing.xl },
  heroText: { gap: Spacing.xs },
  heroTitle: { ...Typography.h2, color: Colors.primary, lineHeight: 38 },
  heroSubtitle: { ...Typography.caption, color: Colors.textSecondary },
  searchWrapper: { position: 'relative', height: 64, justifyContent: 'center' },
  searchCard: { height: 64, justifyContent: 'center' },
  searchInner: { flex: 1, paddingHorizontal: 24, paddingRight: 64, justifyContent: 'center' },
  searchInput: { ...Typography.placeholder, color: Colors.textPrimary, height: '100%' },
  searchBtn: { position: 'absolute', right: 12, width: 40, height: 40, borderRadius: Radius.full, alignItems: 'center', justifyContent: 'center' },
  searchBtnIcon: { alignItems: 'center', justifyContent: 'center' },
  searchCircle: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: Colors.white },
  searchLine: { position: 'absolute', bottom: -4, right: 0, width: 6, height: 2, backgroundColor: Colors.white, borderRadius: 1, transform: [{ rotate: '45deg' }] },

  // Intent card
  intentCard: { height: 96, borderRadius: Radius.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.xxl },
  intentLeft: { gap: 2 },
  intentTitle: { ...Typography.h4, color: Colors.white, letterSpacing: -0.5 },
  intentSub: { ...Typography.labelSm, color: Colors.textWhiteDim, letterSpacing: 1.2 },
  intentIconBg: { width: 48, height: 48, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.borderWhite, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  intentArrow: { alignItems: 'center', justifyContent: 'center' },
  arrowLine: { width: 16, height: 2, backgroundColor: Colors.white, borderRadius: 1 },
  arrowHead: { position: 'absolute', right: 0, width: 8, height: 8, borderTopWidth: 2, borderRightWidth: 2, borderColor: Colors.white, transform: [{ rotate: '45deg' }] },

  // Track
  trackSection: { gap: Spacing.xxl },
  trackHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  trackTitle: { ...Typography.h4, color: Colors.textPrimary },
  liveTag: { backgroundColor: Colors.accentOrange, paddingHorizontal: 12, paddingVertical: 4, borderRadius: Radius.full },
  liveText: { ...Typography.labelSm, color: Colors.secondary, letterSpacing: -0.6 },
  researchCards: { gap: Spacing.xl },
  researchCard: { borderRadius: Radius.xl },
  researchCardInner: { padding: 25, gap: Spacing.lg },
  researchCardTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  researchCardTitle: { ...Typography.h5, color: Colors.textPrimary },
  researchCardDataset: { ...Typography.bodySm, color: Colors.textSecondary, marginTop: 3 },
  researchCardIcon: { width: 34, height: 34, borderRadius: Radius.sm, backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  iconDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  progressSection: { gap: Spacing.sm },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 16 },
  progressLabel: { ...Typography.labelSm, color: Colors.textSecondary, letterSpacing: 0.6 },
  progressPercent: { ...Typography.labelSm, letterSpacing: 0.6 },

  // Bento
  bentoGrid: { flexDirection: 'row', gap: Spacing.base },
  bentoCard: { flex: 1, borderRadius: Radius.xl },
  bentoCardInner: { padding: 21, gap: Spacing.xl, justifyContent: 'space-between', minHeight: 163 },
  bentoIconRow: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  bentoDot: { width: 18, height: 4, borderRadius: 2, backgroundColor: Colors.gray },
  bentoValue: { ...Typography.metricLg, color: Colors.textPrimary, lineHeight: 32 },
  bentoLabel: { ...Typography.label, color: Colors.textSecondary, letterSpacing: 1.2, fontSize: 11 },
});
