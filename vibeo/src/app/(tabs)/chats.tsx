import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { chats } from '../../data/mock';
import { colors } from '../../theme';

export default function Chats() {
  return (
    <SafeAreaView style={s.root}>
      <Text style={s.title}>Chats</Text>
      <FlatList
        data={chats}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <Pressable style={s.row} onPress={() => router.push({ pathname: '/chat/[id]', params: { id: item.id } })}>
            <View style={s.avatar}><Text style={s.initial}>{item.name[0]}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.last} numberOfLines={1}>{item.last}</Text>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 4 }}>
              <Text style={s.time}>{item.time}</Text>
              {item.unread > 0 && <Text style={s.badge}>{item.unread}</Text>}
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  title: { color: colors.text, fontSize: 26, fontWeight: '800', padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#fff', fontWeight: '800', fontSize: 18 },
  name: { color: colors.text, fontWeight: '700', fontSize: 16 },
  last: { color: colors.muted, marginTop: 2 },
  time: { color: colors.muted, fontSize: 12 },
  badge: { color: '#fff', backgroundColor: colors.accent, minWidth: 20, textAlign: 'center', borderRadius: 10, overflow: 'hidden', fontSize: 12, fontWeight: '800', paddingHorizontal: 5 },
});
