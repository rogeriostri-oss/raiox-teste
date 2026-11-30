import type { ColorValue } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
const tab = (title: string, icon: IconName) => ({
  title,
  tabBarIcon: ({ color, size }: { color: ColorValue; size: number }) => <Ionicons name={icon} color={color as string} size={size} />,
});

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.text,
      tabBarInactiveTintColor: colors.muted,
      tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.border },
    }}>
      <Tabs.Screen name="index" options={tab('Início', 'home')} />
      <Tabs.Screen name="chats" options={tab('Chats', 'chatbubbles')} />
      <Tabs.Screen name="criar" options={tab('Criar', 'add-circle')} />
      <Tabs.Screen name="salas" options={tab('Salas', 'people')} />
      <Tabs.Screen name="perfil" options={tab('Perfil', 'person')} />
    </Tabs>
  );
}
