import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius, Shadows, Spacing, Typography } from '@/constants/theme';

interface TopBarProps {
  title: string;
  onActionPress?: () => void;
}

export default function TopBar({ title, onActionPress }: TopBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.inner}>
        <TouchableOpacity style={styles.left} activeOpacity={0.7} onPress={() => router.push('/auth')}>
          <View style={styles.avatarBorder}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitial}>{title[0]}</Text>
            </View>
          </View>
          <Text style={styles.title}>{title}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onActionPress} style={styles.actionBtn} activeOpacity={0.7}>
          <Text style={styles.actionBtnText}>Q</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: Colors.headerBg,
    ...Shadows.card,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarBorder: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: Colors.white,
    overflow: 'hidden',
    padding: 2,
  },
  avatarPlaceholder: {
    flex: 1,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    ...Typography.labelSm,
    color: Colors.white,
    textTransform: 'uppercase',
  },
  title: {
    ...Typography.h5,
    color: Colors.primary,
    letterSpacing: -0.45,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: Colors.gray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnText: {
    ...Typography.captionSm,
    color: Colors.textSecondary,
    fontSize: 14,
  },
});
