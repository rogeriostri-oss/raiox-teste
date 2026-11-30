import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ChatThread } from '../../components/ChatThread';
import { rooms as demoRooms, seedMessages } from '../../data/mock';
import { supabase } from '../../lib/supabase';
import { colors } from '../../theme';

export default function Sala() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const demo = demoRooms.find((r) => r.id === id);
  const [name, setName] = useState(demo?.name ?? 'Sala');

  useEffect(() => {
    if (!supabase || demo) return;
    supabase.from('rooms').select('name').eq('id', id).single().then(({ data }) => data && setName(data.name));
  }, [id, demo]);

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: name }} />
      <View style={s.player}>
        <Ionicons name="play-circle" size={64} color="#ffffff66" />
        <Text style={s.viewers}>{demo ? `${demo.viewers} assistindo juntos · Exemplo` : 'Player em breve'}</Text>
      </View>
      <ChatThread initial={seedMessages} roomId={supabase && !demo ? id : undefined} placeholder="Converse com a sala…" />
    </View>
  );
}

const s = StyleSheet.create({
  player: { height: 220, backgroundColor: '#2A1B6B', alignItems: 'center', justifyContent: 'center', gap: 6 },
  viewers: { color: colors.text, fontWeight: '600' },
});
