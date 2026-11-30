import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { rooms as demoRooms, type Room } from '../../data/mock';
import { supabase } from '../../lib/supabase';
import { colors } from '../../theme';

export default function Salas() {
  const [rooms, setRooms] = useState<Room[]>(supabase ? [] : demoRooms);
  useEffect(() => {
    supabase?.from('rooms').select('id, name, topic, emoji').eq('is_public', true).order('created_at').then(({ data }) =>
      setRooms((data ?? []).map((r) => ({ id: r.id, name: r.name, topic: r.topic ?? '', emoji: r.emoji ?? '💬', viewers: 0, live: false }))));
  }, []);
  return (
    <SafeAreaView style={s.root}>
      <Text style={s.title}>Salas</Text>
      <Text style={s.sub}>Ambientes abertos 24h para assistir e conversar.</Text>
      <FlatList
        data={rooms}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => (
          <Pressable style={s.card} onPress={() => router.push({ pathname: '/sala/[id]', params: { id: item.id } })}>
            <Text style={s.emoji}>{item.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.topic}>{item.topic}</Text>
              <Text style={s.viewers}>{supabase ? 'Entrar na sala' : `${item.viewers} pessoas · Exemplo`}</Text>
            </View>
            {item.live && <Text style={s.live}>Ao vivo</Text>}
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  title: { color: colors.text, fontSize: 26, fontWeight: '800', paddingHorizontal: 16, paddingTop: 16 },
  sub: { color: colors.muted, paddingHorizontal: 16, marginTop: 4 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.surface, borderRadius: 16, padding: 16 },
  emoji: { fontSize: 34 },
  name: { color: colors.text, fontWeight: '700', fontSize: 16 },
  topic: { color: colors.muted, marginTop: 2 },
  viewers: { color: colors.brand, marginTop: 4, fontSize: 12, fontWeight: '600' },
  live: { color: '#fff', backgroundColor: colors.live, fontSize: 11, fontWeight: '800', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
});
