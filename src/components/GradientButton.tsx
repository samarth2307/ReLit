import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients, Radius, Shadows, Typography } from '@/constants/theme';

interface GradientButtonProps {
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
  labelStyle?: TextStyle;
  colors?: readonly [string, string, ...string[]];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  paddingVertical?: number;
  paddingHorizontal?: number;
  borderRadius?: number;
}

export default function GradientButton({
  label,
  onPress,
  style,
  labelStyle,
  colors = Gradients.primary,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 0 },
  paddingVertical = 16,
  paddingHorizontal = 32,
  borderRadius = Radius.full,
}: GradientButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={style}>
      <LinearGradient
        colors={colors}
        start={start}
        end={end}
        style={[
          styles.gradient,
          { paddingVertical, paddingHorizontal, borderRadius },
          Shadows.button,
        ]}
      >
        <Text style={[styles.label, labelStyle]}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  label: {
    ...Typography.btnLabel,
    color: Colors.textWhite,
    textAlign: 'center',
  },
});
