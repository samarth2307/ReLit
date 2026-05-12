import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GlassCard from '@/components/GlassCard';
import Tag from '@/components/Tag';
import { Colors, Gradients, Radius, Shadows, Spacing, Typography } from '@/constants/theme';

// ── Live feed data ─────────────────────────────────────────────────
const FEED_PAPERS = [
  {
    id: '1',
    tag: 'BREAKTHROUGH DISCOVERY',
    tagColor: Colors.secondary,
    tagBg: 'rgba(117,58,0,0.1)',
    title: 'CRISPR-Cas9 Gene Therapy Shows 94% Efficacy in Clinical Trial',
    journal: 'Nature Medicine',
    author: 'Dr. Sarah Chen',
    time: '2h ago',
    reads: '4.2k reads',
    isHero: true,
  },
  {
    id: '2',
    tag: 'NEW PUBLICATION',
    tagColor: Colors.primary,
    tagBg: Colors.primaryLight,
    title: 'Neuroplasticity Mechanisms in Adult Brain Post-Injury Recovery',
    journal: 'Cell',
    author: 'Prof. Marcus Webb',
    time: '5h ago',
    reads: '1.8k reads',
    isHero: false,
  },
  {
    id: '3',
    tag: 'PHASE III RESULTS',
    tagColor: Colors.secondary,
    tagBg: 'rgba(117,58,0,0.08)',
    title: 'Targeted Immunotherapy Doubles Survival Rate in Pancreatic Cancer',
    journal: 'The Lancet',
    author: 'Dr. Elena Volkov',
    time: '8h ago',
    reads: '6.1k reads',
    isHero: false,
  },
  {
    id: '4',
    tag: 'AI IN MEDICINE',
    tagColor: Colors.primary,
    tagBg: Colors.primaryLight,
    title: "Deep Learning Model Predicts Alzheimer's Onset 6 Years Early",
    journal: 'Nature Neuroscience',
    author: 'Dr. Aiko Tanaka',
    time: '12h ago',
    reads: '9.3k reads',
    isHero: false,
  },
];

const TRENDING_TOPICS = ['#Genomics', '#NeuroScience', '#CRISPR', '#Oncology', '#AI_Medicine'];

// ── Weekly Digest data (from newsletter.py) ────────────────────────
const PULSE_METRICS = [
  { value: '47', label: 'PAPERS', accent: false },
  { value: '8', label: 'MUST READ', accent: true },
  { value: '12', label: 'TRIALS', accent: false },
  { value: '6', label: 'REVIEWS', accent: false },
];

const PULSE_PAPERS = [
  {
    id: 'p1',
    aiScore: 94,
    impactLabel: 'BREAKTHROUGH',
    studyType: 'RCT',
    title: 'Low-Dose Colchicine Reduces Major Cardiovascular Events in Chronic Coronary Disease: 5-Year Follow-Up',
    journal: 'New England Journal of Medicine',
    pubDate: 'May 2026',
    keyFinding: 'Colchicine 0.5 mg daily reduced cardiovascular death, MI, and stroke by 31% (HR 0.69) over 5 years in stable CAD.',
    whyCare: [
      'Reframes colchicine as long-term anti-inflammatory adjunct — not just acute therapy',
      'NNT of 31 over 5 years rivals statin therapy numbers',
    ],
    featured: true,
  },
  {
    id: 'p2',
    aiScore: 88,
    impactLabel: 'HIGH IMPACT',
    studyType: 'Meta-Analysis',
    title: 'SGLT2 Inhibitors in HFpEF: Pooled Analysis Across Preserved Ejection Fraction Trials',
    journal: 'The Lancet',
    pubDate: 'May 2026',
    keyFinding: 'Empagliflozin and dapagliflozin reduced HF hospitalisation by 26% in HFpEF across 4 trials (n = 9,842).',
    whyCare: [
      'Settles debate on SGLT2i benefit in truly preserved EF',
      'Effect independent of glycaemic control — all patients eligible',
    ],
    featured: false,
  },
  {
    id: 'p3',
    aiScore: 81,
    impactLabel: 'NOTABLE',
    studyType: 'Cohort',
    title: 'AI-Guided Rhythm Interpretation Reduces Time-to-Defibrillation in Out-of-Hospital VF Arrest',
    journal: 'JAMA Cardiology',
    pubDate: 'Apr 2026',
    keyFinding: 'AI rhythm-analysis in AEDs cut median time-to-first-shock by 8.4 seconds across 14 EMS systems.',
    whyCare: [
      'Every second delay reduces survival ~10% — 8-second gains are clinically meaningful',
      'FDA breakthrough device designation already granted',
    ],
    featured: false,
  },
];

// ── Sub-components ─────────────────────────────────────────────────
function PaperCard({ paper }: { paper: (typeof FEED_PAPERS)[0] }) {
  return (
    <TouchableOpacity activeOpacity={0.88}>
      <GlassCard style={styles.paperCard}>
        <View style={styles.paperCardInner}>
          <View style={[styles.inlineBadge, { backgroundColor: paper.tagBg }]}>
            <Text style={[styles.badgeText, { color: paper.tagColor }]}>{paper.tag}</Text>
          </View>
          <Text style={styles.paperTitle}>{paper.title}</Text>
          <View style={styles.paperMeta}>
            <View style={styles.journalRow}>
              <View style={styles.journalDot} />
              <Text style={styles.journalText}>{paper.journal}</Text>
              <Text style={styles.metaSep}>·</Text>
              <Text style={styles.metaText}>{paper.author}</Text>
            </View>
            <View style={styles.metaRight}>
              <Text style={styles.metaTime}>{paper.time}</Text>
              <View style={styles.readsBadge}>
                <Text style={styles.readsText}>{paper.reads}</Text>
              </View>
            </View>
          </View>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
}

function HeroCard({ paper }: { paper: (typeof FEED_PAPERS)[0] }) {
  return (
    <TouchableOpacity activeOpacity={0.9}>
      <LinearGradient
        colors={Gradients.heroCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.heroCard, Shadows.cardMd]}
      >
        <View style={styles.heroBlob} />
        <View style={[styles.inlineBadge, styles.heroBadge]}>
          <Text style={[styles.badgeText, { color: Colors.secondary }]}>{paper.tag}</Text>
        </View>
        <Text style={styles.heroTitle}>{paper.title}</Text>
        <Text style={styles.heroBody}>
          A landmark study published this week demonstrates unprecedented efficacy in correcting
          hereditary cardiac mutations using next-generation CRISPR delivery mechanisms.
        </Text>
        <View style={styles.heroFooter}>
          <View style={styles.heroAuthorInfo}>
            <Text style={styles.heroAuthorLabel}>Published by</Text>
            <Text style={styles.heroAuthor}>{paper.author}</Text>
          </View>
          <LinearGradient colors={Gradients.primary} style={styles.readBtn}>
            <Text style={styles.readBtnText}>Read →</Text>
          </LinearGradient>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

function FeaturedPulseCard({ paper }: { paper: (typeof PULSE_PAPERS)[0] }) {
  return (
    <TouchableOpacity activeOpacity={0.9}>
      <LinearGradient
        colors={Gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.pulseHeroCard, Shadows.cardMd]}
      >
        <View style={styles.pulseHeroDecor} />

        <View style={styles.pulseHeroTop}>
          <View style={styles.pulseScorePill}>
            <Text style={styles.pulseScoreNum}>{paper.aiScore}</Text>
            <Text style={styles.pulseScoreLbl}>AI SCORE</Text>
          </View>
          <View style={styles.pulseBadgesCol}>
            <View style={[styles.pulseBadge, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
              <Text style={[styles.pulseBadgeText, { color: Colors.white }]}>⚡ {paper.impactLabel}</Text>
            </View>
            <View style={[styles.pulseBadge, { backgroundColor: 'rgba(255,255,255,0.15)', marginTop: 4 }]}>
              <Text style={[styles.pulseBadgeText, { color: 'rgba(255,255,255,0.85)' }]}>{paper.studyType}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.pulseHeroTitle}>{paper.title}</Text>

        <View style={styles.pulseKeyFinding}>
          <Text style={styles.pulseKeyFindingLabel}>KEY FINDING</Text>
          <Text style={styles.pulseKeyFindingText}>"{paper.keyFinding}"</Text>
        </View>

        <View style={styles.pulseWhyCare}>
          {paper.whyCare.map((point, i) => (
            <View key={i} style={styles.pulseWhyCareItem}>
              <Text style={styles.pulseArrow}>▸</Text>
              <Text style={styles.pulseWhyCareText}>{point}</Text>
            </View>
          ))}
        </View>

        <View style={styles.pulseHeroFooter}>
          <Text style={styles.pulseJournalText}>{paper.journal} · {paper.pubDate}</Text>
          <TouchableOpacity style={styles.pulseReadBtn}>
            <Text style={styles.pulseReadBtnText}>Full Analysis →</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

function PulsePaperCard({ paper }: { paper: (typeof PULSE_PAPERS)[0] }) {
  return (
    <TouchableOpacity activeOpacity={0.88}>
      <GlassCard style={styles.pulsePaperCard}>
        <View style={styles.pulsePaperInner}>
          <View style={styles.pulsePaperTop}>
            <View style={styles.pulseScorePillSm}>
              <Text style={styles.pulseScoreNumSm}>{paper.aiScore}</Text>
            </View>
            <View style={[styles.pulseBadge, { backgroundColor: Colors.primaryLight, marginLeft: 8 }]}>
              <Text style={[styles.pulseBadgeText, { color: Colors.primary }]}>⚡ {paper.impactLabel}</Text>
            </View>
            <View style={[styles.pulseBadge, { backgroundColor: 'rgba(117,58,0,0.1)', marginLeft: 4 }]}>
              <Text style={[styles.pulseBadgeText, { color: Colors.secondary }]}>{paper.studyType}</Text>
            </View>
          </View>

          <Text style={styles.pulsePaperTitle}>{paper.title}</Text>
          <Text style={styles.pulsePaperMeta}>{paper.journal} · {paper.pubDate}</Text>

          <View style={styles.pulseFindingBox}>
            <Text style={styles.pulseFindingText}>"{paper.keyFinding}"</Text>
          </View>

          <TouchableOpacity style={styles.pulsePaperCTA}>
            <Text style={styles.pulsePaperCTAText}>Full Analysis →</Text>
          </TouchableOpacity>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
}

// ── Main Screen ────────────────────────────────────────────────────
export default function FeedScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <View style={[StyleSheet.absoluteFillObject, styles.bgTint]} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Page header ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.eyebrow}>TODAY</Text>
          <Text style={styles.pageTitle}>Research Feed</Text>
        </View>

        {/* ── Trending topics ── */}
        <View style={styles.trendingSection}>
          <Text style={styles.sectionLabel}>TRENDING</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsScroll}>
            <View style={styles.tagsRow}>
              {TRENDING_TOPICS.map((tag, i) => (
                <Tag
                  key={tag}
                  label={tag}
                  variant={i === 1 ? 'primary' : i === 2 ? 'secondary' : 'default'}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* ── Live papers ── */}
        <HeroCard paper={FEED_PAPERS[0]} />
        {FEED_PAPERS.slice(1).map((paper) => (
          <PaperCard key={paper.id} paper={paper} />
        ))}

        <TouchableOpacity style={styles.loadMoreBtn} activeOpacity={0.7}>
          <Text style={styles.loadMoreText}>Load More Papers</Text>
        </TouchableOpacity>

        {/* ── Divider ── */}
        <View style={styles.divider} />

        {/* ── Weekly Digest (Research Pulse) ── */}
        <View style={styles.pulseSection}>
          <View style={styles.pulseSectionHeader}>
            <View style={styles.pulseHeaderRow}>
              <View>
                <Text style={styles.pulseEyebrow}>WEEKLY DIGEST</Text>
                <Text style={styles.pulseTitle}>Research Pulse</Text>
              </View>
              <View style={styles.pulseDateChip}>
                <View style={styles.pulseDateDot} />
                <Text style={styles.pulseDateText}>Cardiology · May 12</Text>
              </View>
            </View>
            <Text style={styles.pulseSubtitle}>
              We analysed 47 papers and identified the breakthrough findings you need to know.
            </Text>
          </View>

          {/* Metrics row */}
          <View style={styles.pulseMetricsRow}>
            {PULSE_METRICS.map((m) => (
              <GlassCard key={m.label} style={styles.pulseMetricCard} borderRadius={Radius.lg}>
                <View style={styles.pulseMetricInner}>
                  <Text style={[styles.pulseMetricValue, m.accent && { color: Colors.primary }]}>{m.value}</Text>
                  <Text style={styles.pulseMetricLabel}>{m.label}</Text>
                </View>
              </GlassCard>
            ))}
          </View>

          {/* Featured paper */}
          <FeaturedPulseCard paper={PULSE_PAPERS[0]} />

          {/* Remaining papers */}
          {PULSE_PAPERS.slice(1).map((paper) => (
            <PulsePaperCard key={paper.id} paper={paper} />
          ))}

          {/* Footer */}
          <GlassCard style={styles.pulseFooterCard} borderRadius={Radius.xl}>
            <View style={styles.pulseFooterInner}>
              <Text style={styles.pulseFooterTitle}>Powered by Jivana AI + ReLit</Text>
              <Text style={styles.pulseFooterSub}>Personalised Research Intelligence for Medical Professionals</Text>
            </View>
          </GlassCard>
        </View>
      </ScrollView>
    </View>
  );
}

// ── Styles ─────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  bgTint: { backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.xl, gap: Spacing.xl },
  sectionHeader: { gap: 4 },
  eyebrow: { ...Typography.label, color: Colors.secondary, letterSpacing: 1.4 },
  pageTitle: { ...Typography.h1, color: Colors.primary, lineHeight: 40 },
  trendingSection: { gap: Spacing.sm },
  sectionLabel: { ...Typography.labelSm, color: Colors.textMuted },
  tagsScroll: { marginHorizontal: -Spacing.xl },
  tagsRow: { flexDirection: 'row', gap: Spacing.sm, paddingHorizontal: Spacing.xl },

  // Hero card
  heroCard: { borderRadius: Radius.xl, padding: Spacing.xxl, gap: Spacing.base, overflow: 'hidden' },
  heroBlob: { position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.08)' },
  heroBadge: { backgroundColor: 'rgba(255,255,255,0.95)', alignSelf: 'flex-start' },
  heroTitle: { ...Typography.h4, color: Colors.white, lineHeight: 28 },
  heroBody: { ...Typography.body, color: Colors.textWhiteDim, lineHeight: 22 },
  heroFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.sm },
  heroAuthorInfo: { gap: 2 },
  heroAuthorLabel: { ...Typography.labelSm, color: 'rgba(255,255,255,0.6)', fontSize: 10 },
  heroAuthor: { ...Typography.captionSm, color: Colors.white },
  readBtn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: Radius.full, backgroundColor: Colors.primaryMid },
  readBtnText: { ...Typography.btnSm, color: Colors.white },

  // Paper card
  paperCard: { borderRadius: Radius.xl },
  paperCardInner: { padding: Spacing.xl, gap: Spacing.sm },
  inlineBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: Radius.full, alignSelf: 'flex-start' },
  badgeText: { ...Typography.labelSm, letterSpacing: 0.5, textTransform: 'uppercase', fontSize: 10 },
  paperTitle: { ...Typography.h6, color: Colors.textPrimary, lineHeight: 22 },
  paperMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.xs, flexWrap: 'wrap', gap: 4 },
  journalRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  journalDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary },
  journalText: { ...Typography.captionSm, color: Colors.primary },
  metaSep: { ...Typography.captionSm, color: Colors.textMuted },
  metaText: { ...Typography.captionSm, color: Colors.textSecondary },
  metaRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  metaTime: { ...Typography.captionSm, color: Colors.textMuted },
  readsBadge: { backgroundColor: Colors.primaryLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radius.full },
  readsText: { ...Typography.labelSm, color: Colors.primary, fontSize: 10, textTransform: 'none' as const, letterSpacing: 0 },
  loadMoreBtn: { alignItems: 'center', paddingVertical: Spacing.base },
  loadMoreText: { ...Typography.btnSm, color: Colors.primary },

  // Section divider
  divider: { height: 1, backgroundColor: 'rgba(114,54,82,0.12)', marginVertical: Spacing.base },

  // ── Pulse / Newsletter ──────────────────────────────────────────
  pulseSection: { gap: Spacing.xl, paddingBottom: Spacing.xl },

  pulseSectionHeader: { gap: Spacing.sm },
  pulseHeaderRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  pulseEyebrow: { ...Typography.label, color: Colors.secondary, letterSpacing: 1.4 },
  pulseTitle: { ...Typography.h1, color: Colors.primary, lineHeight: 40 },
  pulseDateChip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.primaryLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.full, alignSelf: 'flex-start', marginTop: 4 },
  pulseDateDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary },
  pulseDateText: { ...Typography.labelSm, color: Colors.primary, fontSize: 10 },
  pulseSubtitle: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },

  // Metrics
  pulseMetricsRow: { flexDirection: 'row', gap: Spacing.sm },
  pulseMetricCard: { flex: 1, borderRadius: Radius.lg },
  pulseMetricInner: { padding: 12, alignItems: 'center', gap: 2 },
  pulseMetricValue: { ...Typography.metricLg, color: Colors.textPrimary },
  pulseMetricLabel: { ...Typography.labelSm, color: Colors.textMuted, fontSize: 8, letterSpacing: 0.3 },

  // Featured hero card
  pulseHeroCard: { borderRadius: Radius.xl, padding: Spacing.xxl, gap: Spacing.base, overflow: 'hidden' },
  pulseHeroDecor: { position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.07)' },
  pulseHeroTop: { flexDirection: 'row', alignItems: 'flex-start' },
  pulseScorePill: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: Radius.lg, paddingHorizontal: 14, paddingVertical: 8, alignItems: 'center', marginRight: 10 },
  pulseScoreNum: { ...Typography.metricLg, color: Colors.white },
  pulseScoreLbl: { ...Typography.labelSm, color: 'rgba(255,255,255,0.7)', fontSize: 8, letterSpacing: 0.3 },
  pulseBadgesCol: { flex: 1 },
  pulseBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full, alignSelf: 'flex-start' },
  pulseBadgeText: { ...Typography.labelSm, fontSize: 10, letterSpacing: 0.3 },
  pulseHeroTitle: { ...Typography.h4, color: Colors.white, lineHeight: 26 },
  pulseKeyFinding: { borderRadius: Radius.md, padding: 12, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  pulseKeyFindingLabel: { ...Typography.labelSm, color: 'rgba(255,255,255,0.6)', marginBottom: 4, fontSize: 9 },
  pulseKeyFindingText: { ...Typography.bodySm, color: Colors.white, fontStyle: 'italic', lineHeight: 18 },
  pulseWhyCare: { gap: 6 },
  pulseWhyCareItem: { flexDirection: 'row', gap: 8 },
  pulseArrow: { color: 'rgba(255,255,255,0.7)', fontWeight: '700', fontSize: 12 },
  pulseWhyCareText: { flex: 1, ...Typography.bodySm, color: Colors.textWhiteDim, lineHeight: 18 },
  pulseHeroFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.xs },
  pulseJournalText: { ...Typography.captionSm, color: 'rgba(255,255,255,0.6)' },
  pulseReadBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full },
  pulseReadBtnText: { ...Typography.btnSm, color: Colors.white, fontSize: 13 },

  // Regular paper card
  pulsePaperCard: { borderRadius: Radius.xl },
  pulsePaperInner: { padding: Spacing.xl, gap: Spacing.sm },
  pulsePaperTop: { flexDirection: 'row', alignItems: 'center' },
  pulseScorePillSm: { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingHorizontal: 10, paddingVertical: 5, alignItems: 'center' },
  pulseScoreNumSm: { ...Typography.captionSm, color: Colors.white, fontFamily: 'Inter_600SemiBold' },
  pulsePaperTitle: { ...Typography.h6, color: Colors.textPrimary, lineHeight: 22 },
  pulsePaperMeta: { ...Typography.captionSm, color: Colors.textMuted },
  pulseFindingBox: { backgroundColor: Colors.primaryLight, borderRadius: Radius.md, padding: 12, borderLeftWidth: 3, borderLeftColor: Colors.primary },
  pulseFindingText: { ...Typography.bodySm, color: Colors.textSecondary, fontStyle: 'italic', lineHeight: 18 },
  pulsePaperCTA: { alignSelf: 'flex-start' },
  pulsePaperCTAText: { ...Typography.btnSm, color: Colors.primary },

  // Footer
  pulseFooterCard: { borderRadius: Radius.xl },
  pulseFooterInner: { padding: Spacing.xl, alignItems: 'center', gap: 4 },
  pulseFooterTitle: { ...Typography.caption, color: Colors.textPrimary, fontFamily: 'Inter_600SemiBold' },
  pulseFooterSub: { ...Typography.bodySm, color: Colors.textMuted, textAlign: 'center' },
});
