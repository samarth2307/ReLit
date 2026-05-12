import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Colors, Radius, Shadows } from '@/constants/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
  borderRadius?: number;
  noBorder?: boolean;
  noShadow?: boolean;
}

export default function GlassCard({
  children,
  style,
  intensity = 30,
  tint = 'light',
  borderRadius = Radius.xl,
  noBorder = false,
  noShadow = false,
}: GlassCardProps) {
  return (
    <View
      style={[
        styles.wrapper,
        { borderRadius },
        !noBorder && styles.border,
        !noShadow && Shadows.card,
        style,
      ]}
    >
      <View style={[styles.blurFallback, { borderRadius }]} />
      <View style={[styles.overlay, { borderRadius }]} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    backgroundColor: Colors.white,
  },
  border: {
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  blurFallback: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  content: {
    flex: 1,
  },
});
