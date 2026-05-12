import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GlassCard from '@/components/GlassCard';
import GradientButton from '@/components/GradientButton';
import { Colors, Gradients, Radius, Shadows, Spacing, Typography } from '@/constants/theme';

const FILTER_TABS = ['Journals (12)', 'Researchers (24)'];

const JOURNAL_PAPERS = [
  { id: '1', title: 'Targeted Immunotherapy: New Insights', preview: 'Exploring the role of T-cell…', accent: Colors.secondary },
  { id: '2', title: 'Global Cancer Statistics 2024', preview: 'Comprehensive analysis across…', accent: Colors.grayDark },
];

const TRENDING_TAGS = [
  { label: '#Genomics', variant: 'default' as const },
  { label: '#NeuroScience', variant: 'primary' as const },
  { label: '#PhaseIII', variant: 'secondary' as const },
  { label: '#SurgicalTech', variant: 'default' as const },
  { label: '#AI_Medicine', variant: 'default' as const },
];

export default function FollowedScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState(0);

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
        {/* Header */}
        <View style={styles.sectionHeader}>
          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>UPDATES</Text>
            <Text style={styles.pageTitle}>Following</Text>
          </View>
          <View style={styles.filterRow}>
            {FILTER_TABS.map((tab, i) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveFilter(i)}
                style={[styles.filterChip, i === activeFilter ? styles.filterChipActive : styles.filterChipInactive]}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterChipText, { color: i === activeFilter ? Colors.primary : Colors.textMuted }]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Discovery Card */}
        <View style={[styles.featuredCard, Shadows.cardMd]}>
          <LinearGradient colors={Gradients.heroCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.featuredOuter}>
            <View style={styles.featuredInner}>
              <View style={styles.featuredBlob} />
              <View style={styles.featuredBadge}>
                <View style={styles.badgeDot} />
                <Text style={styles.featuredBadgeText}>BREAKTHROUGH DISCOVERY</Text>
              </View>
              <Text style={styles.featuredTitle}>{`CRISPR-Cas9\napplication in\nCardiomyopathy\nPhase II`}</Text>
              <Text style={styles.featuredBody}>
                A new publication from the Harvard Medical Journal reveals significant progress in targeted gene editing for hereditary heart conditions.
              </Text>
              <GradientButton label="Read Full Journal →" colors={Gradients.primary} style={styles.featuredCTA} borderRadius={Radius.xxxl} />
              <View style={styles.featuredImageWrapper}>
                <LinearGradient colors={['#1a0e14', '#2d1520']} style={styles.featuredImagePlaceholder}>
                  {[0, 1, 2, 3].map((i) => (
                    <View key={i} style={[styles.moleculeNode, { left: 30 + i * 60, top: 30 + (i % 2 === 0 ? 0 : 30), backgroundColor: `rgba(114,54,82,${0.3 + i * 0.15})` }]} />
                  ))}
                </LinearGradient>
                <View style={styles.authorChip}>
                  <View>
                    <Text style={styles.authorLabel}>PUBLISHED BY</Text>
                    <Text style={styles.authorName}>Dr. Elena Volkov</Text>
                  </View>
                  <View style={styles.authorAvatar}>
                    <Text style={styles.authorAvatarInitial}>EV</Text>
                  </View>
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Journal Card */}
        <GlassCard style={styles.journalCard}>
          <View style={styles.journalCardInner}>
            <View style={styles.journalHeader}>
              <View style={styles.journalLeft}>
                <View style={styles.journalIconBg}><View style={styles.journalIcon} /></View>
                <View>
                  <Text style={styles.journalName}>The Lancet{'\n'}Oncology</Text>
                  <Text style={styles.journalTime}>Updated 4 hours ago</Text>
                </View>
              </View>
              <TouchableOpacity><Text style={styles.starIcon}>★</Text></TouchableOpacity>
            </View>
            <View style={styles.paperList}>
              {JOURNAL_PAPERS.map((paper) => (
                <View key={paper.id} style={styles.paperListItem}>
                  <View style={[styles.paperAccent, { backgroundColor: paper.accent }]} />
                  <View style={styles.paperListContent}>
                    <Text style={styles.paperListTitle}>{paper.title}</Text>
                    <Text style={styles.paperListPreview}>{paper.preview}</Text>
                  </View>
                </View>
              ))}
            </View>
            <View style={styles.journalFooter}>
              <Text style={styles.journalFooterLeft}>12 NEW PAPERS THIS WEEK</Text>
              <TouchableOpacity><Text style={styles.journalViewBtn}>View Publication</Text></TouchableOpacity>
            </View>
          </View>
        </GlassCard>

        {/* Researcher Card */}
        <LinearGradient colors={Gradients.researcherCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.researcherCard, Shadows.cardMd]}>
          <View style={styles.researcherTop}>
            <View style={styles.researcherAvatarBorder}>
              <LinearGradient colors={['#8e4d6a', '#723652']} style={styles.researcherAvatarInner}>
                <Text style={styles.researcherAvatarText}>JT</Text>
              </LinearGradient>
            </View>
            <View style={styles.activeNowBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeNowText}>ACTIVE NOW</Text>
            </View>
          </View>
          <Text style={styles.researcherName}>Dr. Julian Thorne</Text>
          <Text style={styles.researcherSpecialty}>Neurobiology Specialist</Text>
          <View style={styles.quoteCard}>
            <Text style={styles.quoteText}>{`"Reviewing the latest findings on synaptic plasticity from the Zurich lab."`}</Text>
          </View>
          <TouchableOpacity style={styles.messageBtn} activeOpacity={0.85}>
            <Text style={styles.messageBtnText}>Message Researcher</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Impact Score Card */}
        <GlassCard style={styles.metricsCard}>
          <View style={styles.metricsInner}>
            <Text style={styles.metricsLabel}>IMPACT SCORE</Text>
            <View style={styles.metricsValueRow}>
              <Text style={styles.metricsValue}>98.4</Text>
              <Text style={styles.trendArrow}>↑</Text>
            </View>
            <Text style={styles.metricsCaption}>Top 2% in clinical neurology studies</Text>
            <View style={styles.avatarStack}>
              {['#e2e8f0', '#cbd5e1', '#94a3b8'].map((color, i) => (
                <View key={i} style={[styles.stackAvatar, { backgroundColor: color, marginLeft: i === 0 ? 0 : -12 }]} />
              ))}
              <View style={[styles.stackAvatar, styles.stackAvatarCount, { marginLeft: -12 }]}>
                <Text style={styles.stackCount}>+8</Text>
              </View>
            </View>
          </View>
        </GlassCard>

        {/* Trending Tags */}
        <GlassCard style={styles.tagsCard}>
          <View style={styles.tagsCardInner}>
            <Text style={styles.tagsCardLabel}>TRENDING TAGS</Text>
            <View style={styles.tagsWrap}>
              {TRENDING_TAGS.map((tag) => (
                <TouchableOpacity
                  key={tag.label}
                  style={[styles.trendingTag, tag.variant === 'primary' && { backgroundColor: Colors.primaryLight }, tag.variant === 'secondary' && { backgroundColor: 'rgba(117,58,0,0.05)' }, tag.variant === 'default' && { backgroundColor: Colors.grayMid }]}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.trendingTagText, tag.variant === 'primary' && { color: Colors.primary }, tag.variant === 'secondary' && { color: Colors.secondary }]}>{tag.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.recommendBox}>
              <Text style={styles.recommendLabel}>RECOMMENDATION</Text>
              <Text style={styles.recommendText}>Based on your activity: The Mayo Clinic Proceedings</Text>
            </View>
          </View>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.xl, gap: Spacing.xl },
  sectionHeader: { gap: Spacing.sm },
  headerText: { gap: Spacing.sm },
  eyebrow: { ...Typography.label, color: Colors.secondary, letterSpacing: 1.4 },
  pageTitle: { ...Typography.h1, color: Colors.primary },
  filterRow: { flexDirection: 'row', gap: Spacing.sm },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full },
  filterChipActive: { backgroundColor: Colors.gray },
  filterChipInactive: { backgroundColor: Colors.white, ...Shadows.card },
  filterChipText: { ...Typography.captionSm, fontFamily: 'Inter_600SemiBold' },
  featuredCard: { borderRadius: Radius.xxxl + 2, overflow: 'hidden' },
  featuredOuter: { padding: 1, borderRadius: Radius.xxxl + 2 },
  featuredInner: { backgroundColor: Colors.white, borderRadius: Radius.xxxl, padding: Spacing.xxl, gap: Spacing.base, overflow: 'hidden' },
  featuredBlob: { position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(117,58,0,0.05)' },
  featuredBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(117,58,0,0.1)', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: Radius.full },
  badgeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.secondary },
  featuredBadgeText: { ...Typography.labelSm, color: Colors.secondary, letterSpacing: 0.5 },
  featuredTitle: { ...Typography.h3, color: Colors.textPrimary, lineHeight: 34, marginTop: 8 },
  featuredBody: { ...Typography.body, color: Colors.textSecondary, lineHeight: 24 },
  featuredCTA: { alignSelf: 'flex-start' },
  featuredImageWrapper: { height: 180, borderRadius: Radius.xl, overflow: 'hidden', marginTop: Spacing.sm, position: 'relative' },
  featuredImagePlaceholder: { flex: 1, position: 'relative' },
  moleculeNode: { position: 'absolute', width: 40, height: 40, borderRadius: 20 },
  authorChip: { position: 'absolute', bottom: 12, left: 12, right: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: Radius.xl, backgroundColor: 'rgba(255,255,255,0.7)', overflow: 'hidden' },
  authorLabel: { ...Typography.labelSm, color: Colors.primary },
  authorName: { ...Typography.captionSm, color: Colors.textPrimary, fontFamily: 'Inter_600SemiBold' },
  authorAvatar: { width: 26, height: 26, borderRadius: 13, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  authorAvatarInitial: { ...Typography.labelSm, color: Colors.white, fontSize: 9 },
  journalCard: { borderRadius: Radius.xl },
  journalCardInner: { padding: Spacing.xxl, gap: Spacing.xxl },
  journalHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  journalLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  journalIconBg: { width: 48, height: 48, borderRadius: Radius.full, backgroundColor: Colors.gray, alignItems: 'center', justifyContent: 'center' },
  journalIcon: { width: 20, height: 20, borderRadius: 4, backgroundColor: Colors.textMuted },
  journalName: { ...Typography.h4, color: Colors.textPrimary, lineHeight: 26 },
  journalTime: { ...Typography.captionSm, color: Colors.textLight, letterSpacing: -0.3 },
  starIcon: { fontSize: 18, color: Colors.primary },
  paperList: { gap: Spacing.sm },
  paperListItem: { flexDirection: 'row', gap: 16, padding: 16, borderRadius: Radius.xl },
  paperAccent: { width: 5, height: 8, borderRadius: Radius.full, marginTop: 8 },
  paperListContent: { flex: 1 },
  paperListTitle: { ...Typography.body, color: Colors.textPrimary, fontFamily: 'Inter_600SemiBold', lineHeight: 22 },
  paperListPreview: { ...Typography.body, color: Colors.textSecondary },
  journalFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: Spacing.xl, borderTopWidth: 1, borderTopColor: 'rgba(213,193,199,0.1)', marginTop: Spacing.xl },
  journalFooterLeft: { ...Typography.captionSm, color: Colors.textMuted, fontFamily: 'Inter_600SemiBold', textTransform: 'uppercase' },
  journalViewBtn: { ...Typography.btnSm, color: Colors.primary },
  researcherCard: { borderRadius: Radius.xl, padding: Spacing.xxl, gap: Spacing.md, overflow: 'hidden', ...Shadows.cardMd },
  researcherTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  researcherAvatarBorder: { width: 64, height: 64, borderRadius: Radius.full, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', padding: 2, overflow: 'hidden' },
  researcherAvatarInner: { flex: 1, borderRadius: Radius.full, alignItems: 'center', justifyContent: 'center' },
  researcherAvatarText: { ...Typography.captionSm, color: Colors.white, fontFamily: 'Inter_600SemiBold' },
  activeNowBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 4, borderRadius: Radius.full, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.2)' },
  activeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#4ade80' },
  activeNowText: { ...Typography.labelSm, color: Colors.white },
  researcherName: { ...Typography.h3, color: Colors.white, marginTop: Spacing.lg },
  researcherSpecialty: { ...Typography.body, color: Colors.textWhiteDim },
  quoteCard: { borderRadius: Radius.xl, padding: 17, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginTop: Spacing.sm },
  quoteText: { ...Typography.bodySm, color: Colors.white, fontStyle: 'italic', lineHeight: 18 },
  messageBtn: { backgroundColor: Colors.white, borderRadius: Radius.xxxl, paddingVertical: 16, alignItems: 'center', marginTop: Spacing.xl },
  messageBtnText: { ...Typography.btnLabel, color: Colors.primary },
  metricsCard: { borderRadius: Radius.xl },
  metricsInner: { padding: 25, gap: Spacing.sm },
  metricsLabel: { ...Typography.label, color: Colors.textMuted, letterSpacing: 1.2 },
  metricsValueRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginTop: Spacing.base },
  metricsValue: { ...Typography.display, color: Colors.primary, lineHeight: 52 },
  trendArrow: { fontSize: 20, color: '#4ade80', marginBottom: 8, fontFamily: 'Inter_600SemiBold' },
  metricsCaption: { ...Typography.bodySm, color: Colors.textSecondary },
  avatarStack: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.xl },
  stackAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: Colors.white },
  stackAvatarCount: { backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  stackCount: { ...Typography.labelSm, color: Colors.white, fontSize: 10 },
  tagsCard: { borderRadius: Radius.xl },
  tagsCardInner: { padding: 25, gap: Spacing.base },
  tagsCardLabel: { ...Typography.label, color: Colors.textMuted, letterSpacing: 1.2 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  trendingTag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.full },
  trendingTagText: { ...Typography.captionSm, color: Colors.textSecondary, fontFamily: 'Inter_600SemiBold' },
  recommendBox: { backgroundColor: 'rgba(117,58,0,0.05)', borderRadius: Radius.xl, padding: 16, gap: 4, marginTop: Spacing.sm },
  recommendLabel: { ...Typography.labelSm, color: Colors.secondary, letterSpacing: -0.3 },
  recommendText: { ...Typography.captionSm, color: Colors.textPrimary, fontFamily: 'Inter_600SemiBold', lineHeight: 20 },
});
