import { useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export type Msg = { id: string; author: string; text: string; mine?: boolean };

export function ChatThread({ initial, placeholder = 'Mensagem…' }: { initial: Msg[]; placeholder?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>(initial);
  const [text, setText] = useState('');
  const ref = useRef<FlatList<Msg>>(null);

  function send() {
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { id: String(Date.now()), author: 'Você', text: t, mine: true }]);
    setText('');
    setTimeout(() => ref.current?.scrollToEnd({ animated: true }), 50);
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <FlatList
        ref={ref}
        data={msgs}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: 12, gap: 8 }}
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
