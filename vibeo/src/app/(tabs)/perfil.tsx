import { StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { colors } from '../../theme';

export default function Perfil() {
  const [discover, setDiscover] = useState(false);
  const [timeLimit, setTimeLimit] = useState(true);
  return (
    <SafeAreaView style={s.root}>
      <View style={s.head}>
        <View style={s.avatar}><Text style={s.initial}>V</Text></View>
        <Text style={s.name}>@voce</Text>
        <View style={s.stats}>
          {[['0', 'Seguindo'], ['0', 'Seguidores'], ['0', 'Curtidas']].map(([n, l]) => (
            <View key={l} style={{ alignItems: 'center' }}><Text style={s.n}>{n}</Text><Text style={s.l}>{l}</Text></View>
          ))}
        </View>
      </View>
      <Text style={s.section}>Privacidade e bem-estar</Text>
      <View style={s.row}>
        <View style={{ flex: 1 }}>
          <Text style={s.label}>Aparecer em Conexões</Text>
          <Text style={s.sub}>Só descobrem você se autorizar. Desligado por padrão.</Text>
        </View>
        <Switch value={discover} onValueChange={setDiscover} />
      </View>
      <View style={s.row}>
        <View style={{ flex: 1 }}>
          <Text style={s.label}>Lembrete de tempo de uso</Text>
          <Text style={s.sub}>Aviso depois de 60 minutos seguidos.</Text>
        </View>
        <Switch value={timeLimit} onValueChange={setTimeLimit} />
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  head: { alignItems: 'center', padding: 24, gap: 8 },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#fff', fontSize: 36, fontWeight: '900' },
  name: { color: colors.text, fontSize: 18, fontWeight: '700' },
  stats: { flexDirection: 'row', gap: 32, marginTop: 8 },
  n: { color: colors.text, fontWeight: '800', fontSize: 18 },
  l: { color: colors.muted, fontSize: 12 },
  section: { color: colors.muted, paddingHorizontal: 16, paddingVertical: 8, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface, marginHorizontal: 16, marginBottom: 10, borderRadius: 14, padding: 14 },
  label: { color: colors.text, fontWeight: '600', fontSize: 15 },
  sub: { color: colors.muted, fontSize: 12, marginTop: 2 },
});
