import { Tabs } from 'expo-router';
import BottomTabBar from '@/components/BottomTabBar';
import TopBar from '@/components/TopBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{
        header: ({ route }) => {
          const titles: Record<string, string> = {
            index: 'Discovery',
            feed: 'Discovery',
            followed: 'Discovery',
            star: 'Discovery',
          };
          return <TopBar title={titles[route.name] ?? 'Discovery'} />;
        },
      }}
    >
      <Tabs.Screen name="feed" options={{ title: 'Feed' }} />
      <Tabs.Screen name="followed" options={{ title: 'Followed' }} />
      <Tabs.Screen name="star" options={{ title: 'Star' }} />
      <Tabs.Screen name="index" options={{ title: 'Resurge' }} />
    </Tabs>
  );
}
