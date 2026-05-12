import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors, Radius, Typography } from '@/constants/theme';

type TagVariant = 'default' | 'primary' | 'secondary' | 'active' | 'white';

interface TagProps {
  label: string;
  variant?: TagVariant;
  onPress?: () => void;
  style?: ViewStyle;
}

const variantStyles: Record<TagVariant, { bg: string; text: string }> = {
  default: { bg: Colors.gray, text: Colors.textSecondary },
  primary: { bg: Colors.primaryLight, text: Colors.primary },
  secondary: { bg: Colors.secondaryLight, text: Colors.secondary },
  active: { bg: Colors.white, text: Colors.primary },
  white: { bg: 'rgba(255,255,255,0.2)', text: Colors.white },
};

export default function Tag({ label, variant = 'default', onPress, style }: TagProps) {
  const { bg, text } = variantStyles[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      style={[styles.tag, { backgroundColor: bg }, style]}
    >
      <Text style={[styles.label, { color: text }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  label: {
    ...Typography.bodySm,
    fontFamily: 'Inter_600SemiBold',
  },
});
