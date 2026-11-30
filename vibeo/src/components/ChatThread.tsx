import { useEffect, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { colors } from '../theme';

export type Msg = { id: string; author: string; text: string; mine?: boolean };

type Row = { id: string; sender_id: string; body: string | null; profiles?: { username: string } | null };

/** Com `roomId` (uuid) e Supabase configurado: histórico + tempo real. Senão: estado local (demo). */
export function ChatThread({ initial, roomId, placeholder = 'Mensagem…' }: { initial: Msg[]; roomId?: string; placeholder?: string }) {
  const { session } = useAuth();
  const me = session?.user.id;
  const live = !!supabase && !!roomId && !!me;
  const [msgs, setMsgs] = useState<Msg[]>(live ? [] : initial);
  const [text, setText] = useState('');
  const ref = useRef<FlatList<Msg>>(null);
  const toMsg = (r: Row): Msg => ({ id: r.id, author: r.profiles?.username ?? 'alguém', text: r.body ?? '', mine: r.sender_id === me });

  useEffect(() => {
    if (!live || !supabase) return;
    let alive = true;
    const names = new Map<string, string>();
    const sb = supabase;

    sb.from('messages').select('id, sender_id, body, profiles(username)').eq('room_id', roomId!)
      .order('created_at', { ascending: false }).limit(50)
      .then(({ data }) => alive && data && setMsgs((data as unknown as Row[]).reverse().map(toMsg)));

    const ch = sb.channel(`room:${roomId}`).on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'messages', filter: `room_id=eq.${roomId}` },
      async (p) => {
        const r = p.new as Row;
        if (!names.has(r.sender_id)) {
          const { data } = await sb.from('profiles').select('username').eq('id', r.sender_id).single();
          names.set(r.sender_id, data?.username ?? 'alguém');
        }
        setMsgs((m) => (m.some((x) => x.id === r.id) ? m : [...m, toMsg({ ...r, profiles: { username: names.get(r.sender_id)! } })]));
      },
    ).subscribe();
    return () => { alive = false; sb.removeChannel(ch); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, me]);

  async function send() {
    const t = text.trim();
    if (!t) return;
    setText('');
    if (live && supabase) {
      const { error } = await supabase.from('messages').insert({ room_id: roomId, sender_id: me, body: t });
      if (error) setText(t);
    } else {
      setMsgs((m) => [...m, { id: String(Date.now()), author: 'Você', text: t, mine: true }]);
    }
    setTimeout(() => ref.current?.scrollToEnd({ animated: true }), 80);
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <FlatList
        ref={ref}
        data={msgs}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: 12, gap: 8 }}
        onContentSizeChange={() => ref.current?.scrollToEnd({ animated: false })}
        renderItem={({ item }) => (
          <View style={[s.bubble, item.mine && s.mine]}>
            {!item.mine && <Text style={s.author}>{item.author}</Text>}
            <Text style={s.text}>{item.text}</Text>
          </View>
        )}
      />
      <View style={s.bar}>
        <TextInput value={text} onChangeText={setText} onSubmitEditing={send} placeholder={placeholder}
          placeholderTextColor={colors.muted} style={s.input} />
        <Pressable onPress={send} style={s.send}><Ionicons name="send" size={18} color="#fff" /></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  bubble: { alignSelf: 'flex-start', maxWidth: '80%', backgroundColor: colors.surface2, padding: 10, borderRadius: 14 },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.brand },
  author: { color: colors.accent, fontSize: 12, fontWeight: '700', marginBottom: 2 },
  text: { color: colors.text, fontSize: 15 },
  bar: { flexDirection: 'row', gap: 8, padding: 10, borderTopWidth: 1, borderColor: colors.border, backgroundColor: colors.bg },
  input: { flex: 1, backgroundColor: colors.surface, color: colors.text, borderRadius: 22, paddingHorizontal: 16, height: 42 },
  send: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
});
