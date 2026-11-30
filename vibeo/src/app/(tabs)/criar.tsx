import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme';

const options = [
  { icon: 'videocam', label: 'Gravar vídeo', sub: 'Curto ou longo' },
  { icon: 'cloud-upload', label: 'Enviar da galeria', sub: 'Em breve: upload via Cloudflare Stream/Mux' },
  { icon: 'radio', label: 'Iniciar transmissão ao vivo', sub: 'Em breve: LiveKit' },
  { icon: 'people-circle', label: 'Criar sala', sub: 'Assista junto com amigos' },
] as const;

export default function Criar() {
  return (
    <SafeAreaView style={s.root}>
      <Text style={s.title}>Criar</Text>
      <View style={{ padding: 16, gap: 12 }}>
        {options.map((o) => (
          <Pressable key={o.label} style={s.row}>
            <Ionicons name={o.icon} size={28} color={colors.brand} />
            <View style={{ flex: 1 }}>
              <Text style={s.label}>{o.label}</Text>
              <Text style={s.sub}>{o.sub}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  title: { color: colors.text, fontSize: 26, fontWeight: '800', padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.surface, borderRadius: 16, padding: 16 },
  label: { color: colors.text, fontWeight: '700', fontSize: 16 },
  sub: { color: colors.muted, marginTop: 2, fontSize: 13 },
});
