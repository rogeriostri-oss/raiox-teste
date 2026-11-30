import { StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ChatThread } from '../../components/ChatThread';
import { rooms, seedMessages } from '../../data/mock';
import { colors } from '../../theme';

export default function Sala() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const room = rooms.find((r) => r.id === id) ?? rooms[0];
  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: room.name }} />
      <View style={s.player}>
        <Ionicons name="play-circle" size={64} color="#ffffff66" />
        <Text style={s.viewers}>{room.viewers} assistindo juntos · Exemplo</Text>
      </View>
      <ChatThread initial={seedMessages} placeholder="Converse com a sala…" />
    </View>
  );
}

const s = StyleSheet.create({
  player: { height: 220, backgroundColor: '#2A1B6B', alignItems: 'center', justifyContent: 'center', gap: 6 },
  viewers: { color: colors.text, fontWeight: '600' },
});
