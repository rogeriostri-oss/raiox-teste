import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '../lib/auth';
import { colors } from '../theme';

function Routes() {
  const { ready, session, demo } = useAuth();
  if (!ready) return null;
  const authed = demo || !!session;
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: colors.bg }, headerTintColor: colors.text, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Protected guard={authed}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="sala/[id]" options={{ title: 'Sala' }} />
        <Stack.Screen name="chat/[id]" options={{ title: 'Conversa' }} />
      </Stack.Protected>
      <Stack.Protected guard={!authed}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Routes />
    </AuthProvider>
  );
}
