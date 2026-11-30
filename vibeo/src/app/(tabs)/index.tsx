import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { fmt, videos } from '../../data/mock';
import { colors } from '../../theme';

const TABS = ['Seguindo', 'Para você', 'Ao vivo'] as const;

export default function Feed() {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Para você');
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [h, setH] = useState(height - 60);
  const data = tab === 'Ao vivo' ? videos.filter((v) => v.live) : videos;

  return (
    <View style={{ flex: 1 }} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      <FlatList
        key={tab}
        data={data}
        keyExtractor={(v) => v.id}
        pagingEnabled
        snapToInterval={h}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        getItemLayout={(_, i) => ({ length: h, offset: h * i, index: i })}
        renderItem={({ item }) => (
          <View style={[s.card, { height: h, backgroundColor: item.color }]}>
            <View style={s.center}><Ionicons name="play-circle" size={84} color="#ffffff55" /></View>

            <View style={[s.side, { bottom: 150 }]}>
              <Pressable style={s.action} onPress={() => setLiked((l) => ({ ...l, [item.id]: !l[item.id] }))}>
                <Ionicons name={liked[item.id] ? 'heart' : 'heart-outline'} size={32} color={liked[item.id] ? colors.accent : '#fff'} />
                <Text style={s.count}>{fmt(item.likes + (liked[item.id] ? 1 : 0))}</Text>
              </Pressable>
              <Pressable style={s.action} onPress={() => router.push({ pathname: '/sala/[id]', params: { id: item.roomId } })}>
                <Ionicons name="chatbubble-ellipses" size={30} color="#fff" />
                <Text style={s.count}>{fmt(item.comments)}</Text>
              </Pressable>
              <Pressable style={s.action}><Ionicons name="share-social" size={30} color="#fff" /><Text style={s.count}>Enviar</Text></Pressable>
            </View>

            <View style={s.bottom}>
              <Text style={s.author}>{item.author}</Text>
              <Text style={s.caption}>{item.caption}</Text>
              <Pressable style={s.room} onPress={() => router.push({ pathname: '/sala/[id]', params: { id: item.roomId } })}>
                <View style={{ flex: 1 }}>
                  <Text style={s.roomName}>{item.roomName}</Text>
                  <Text style={s.roomSub}>{item.viewers} pessoas conversando · Exemplo</Text>
                </View>
                {item.live && <Text style={s.live}>Ao vivo</Text>}
                <Text style={s.join}>Entrar na conversa</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
      <View style={[s.top, { paddingTop: insets.top + 6 }]} pointerEvents="box-none">
        <Text style={s.logo}>vibeo.</Text>
        <View style={s.tabs}>
          {TABS.map((t) => (
            <Pressable key={t} onPress={() => setTab(t)}>
              <Text style={[s.tabText, tab === t && s.tabActive]}>{t}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { width: '100%', justifyContent: 'flex-end' },
  center: { ...StyleSheet.absoluteFill as object, alignItems: 'center', justifyContent: 'center' },
  top: { position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center', gap: 8, paddingBottom: 8 },
  logo: { color: '#fff', fontWeight: '900', fontSize: 22, letterSpacing: -0.5 },
  tabs: { flexDirection: 'row', gap: 20 },
  tabText: { color: '#ffffffaa', fontSize: 16, fontWeight: '600' },
  tabActive: { color: '#fff', textDecorationLine: 'underline' },
  side: { position: 'absolute', right: 12, gap: 18, alignItems: 'center' },
  action: { alignItems: 'center', gap: 2 },
  count: { color: '#fff', fontSize: 12, fontWeight: '600' },
  bottom: { padding: 14, gap: 6, paddingRight: 70 },
  author: { color: '#fff', fontWeight: '800', fontSize: 16 },
  caption: { color: '#fff', fontSize: 15 },
  room: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#000000aa', borderRadius: 14, padding: 10, marginTop: 6 },
  roomName: { color: '#fff', fontWeight: '700' },
  roomSub: { color: colors.muted, fontSize: 12 },
  live: { color: '#fff', backgroundColor: colors.live, fontSize: 11, fontWeight: '800', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
  join: { color: '#fff', backgroundColor: colors.brand, fontWeight: '700', fontSize: 12, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, overflow: 'hidden' },
});
