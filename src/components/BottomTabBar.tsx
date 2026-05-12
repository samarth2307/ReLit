import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Colors, Gradients, Radius, Shadows, Typography } from '@/constants/theme';

const FeedIcon = ({ active }: { active: boolean }) => (
  <View style={{ width: 20, height: 18, gap: 3 }}>
    {[0, 1, 2].map((i) => (
      <View
        key={i}
        style={{
          height: 3,
          borderRadius: 2,
          backgroundColor: active ? Colors.white : Colors.textMuted,
          width: i === 2 ? '60%' : '100%',
        }}
      />
    ))}
  </View>
);

const FollowedIcon = ({ active }: { active: boolean }) => (
  <View style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 2,
        borderColor: active ? Colors.white : Colors.textMuted,
      }}
    />
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        width: 20,
        height: 8,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        borderWidth: 2,
        borderBottomWidth: 0,
        borderColor: active ? Colors.white : Colors.textMuted,
        backgroundColor: 'transparent',
      }}
    />
  </View>
);

const StarIcon = ({ active }: { active: boolean }) => {
  const color = active ? Colors.white : Colors.textMuted;
  return (
    <View style={{ width: 20, height: 19, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 0, height: 0, borderLeftWidth: 10, borderRightWidth: 10, borderBottomWidth: 14, borderStyle: 'solid', borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: color }} />
      <View style={{ position: 'absolute', top: 8, width: 0, height: 0, borderLeftWidth: 12, borderRightWidth: 12, borderTopWidth: 10, borderStyle: 'solid', borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: color }} />
    </View>
  );
};

const ResurgeIcon = ({ active }: { active: boolean }) => (
  <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 2.5,
        borderColor: active ? Colors.white : Colors.textMuted,
      }}
    />
    <View
      style={{
        position: 'absolute',
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: active ? Colors.white : Colors.textMuted,
      }}
    />
  </View>
);

const TABS = [
  { key: 'feed', label: 'FEED', Icon: FeedIcon },
  { key: 'followed', label: 'FOLLOWED', Icon: FollowedIcon },
  { key: 'star', label: 'STAR', Icon: StarIcon },
  { key: 'index', label: 'RESURGE', Icon: ResurgeIcon },
];

export default function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 8 }]}>
      <View style={styles.overlay} />
      <View style={styles.inner}>
        {state.routes.map((route, index) => {
          const tab = TABS.find((t) => t.key === route.name) ?? TABS[index % TABS.length];
          const isActive = state.index === index;

          const onPress = () => {
            if (!isActive) {
              navigation.navigate(route.name);
            }
          };

          if (isActive) {
            return (
              <TouchableOpacity key={route.key} onPress={onPress} activeOpacity={0.9}>
                <LinearGradient
                  colors={Gradients.primary}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.activeTab, Shadows.glow]}
                >
                  <tab.Icon active />
                  <Text style={styles.activeLabelText}>{tab.label}</Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <tab.Icon active={false} />
              <Text style={styles.labelText}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.navBg,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    ...Shadows.nav,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  tab: {
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
  },
  activeTab: {
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingTop: 4,
  },
  labelText: {
    ...Typography.labelSm,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  activeLabelText: {
    ...Typography.labelSm,
    color: Colors.white,
    fontSize: 8,
    letterSpacing: 0.5,
  },
});
