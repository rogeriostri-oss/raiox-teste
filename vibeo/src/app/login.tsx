import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import { colors } from '../theme';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function submit() {
    if (!supabase) return;
    setBusy(true);
    setMsg('');
    const fn = mode === 'in' ? supabase.auth.signInWithPassword : supabase.auth.signUp;
    const { data, error } = await fn.call(supabase.auth, { email: email.trim(), password });
    setBusy(false);
    if (error) setMsg(error.message);
    else if (mode === 'up' && !data.session) setMsg('Conta criada. Confirme o e-mail e entre.');
  }

  return (
    <SafeAreaView style={s.root}>
      <Text style={s.logo}>vibeo.</Text>
      <Text style={s.slogan}>Assista. Converse. Conecte-se.</Text>
      <View style={{ gap: 12, marginTop: 32 }}>
        <TextInput style={s.input} placeholder="E-mail" placeholderTextColor={colors.muted}
          autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <TextInput style={s.input} placeholder="Senha (mín. 6)" placeholderTextColor={colors.muted}
          secureTextEntry value={password} onChangeText={setPassword} onSubmitEditing={submit} />
        {!!msg && <Text style={s.msg}>{msg}</Text>}
        <Pressable style={s.btn} onPress={submit} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>{mode === 'in' ? 'Entrar' : 'Criar conta'}</Text>}
        </Pressable>
        <Pressable onPress={() => setMode(mode === 'in' ? 'up' : 'in')}>
          <Text style={s.link}>{mode === 'in' ? 'Não tem conta? Criar conta' : 'Já tem conta? Entrar'}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, padding: 24, justifyContent: 'center' },
  logo: { color: '#fff', fontSize: 44, fontWeight: '900', textAlign: 'center' },
  slogan: { color: colors.muted, textAlign: 'center', marginTop: 4 },
  input: { backgroundColor: colors.surface, color: colors.text, borderRadius: 14, paddingHorizontal: 16, height: 50 },
  btn: { backgroundColor: colors.brand, borderRadius: 14, height: 50, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  link: { color: colors.brand, textAlign: 'center', fontWeight: '600' },
  msg: { color: colors.accent, textAlign: 'center' },
});
