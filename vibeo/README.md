# VIBEO — Assista. Converse. Conecte-se.

Protótipo do MVP (nome provisório, sujeito a validação de marca e domínio).

## Rodar
```bash
npm install
npx expo start        # a: Android · i: iOS · w: web
npm run typecheck
```

## O que já existe (Fase 1, com dados de exemplo)
- **Início**: feed vertical com abas Seguindo / Para você / Ao vivo, curtir, e botão "Entrar na conversa" em cada vídeo
- **Chats**: lista e conversa (estado local)
- **Salas**: salas permanentes por tema + sala de vídeo com chat
- **Criar**: ponto de entrada (gravar, enviar, live, criar sala) — ainda sem ação
- **Perfil**: privacidade ("Conexões" desligado por padrão) e lembrete de tempo de uso
- `supabase/migrations/0001_init.sql`: schema com RLS (perfis, seguidores, bloqueios, vídeos, salas, mensagens, denúncias)

## Próximos passos
1. Criar projeto Supabase, aplicar a migration, trocar `src/data/mock.ts` por queries
2. Auth (telefone/e-mail) + onboarding de perfil
3. Mensagens em tempo real via Supabase Realtime
4. Upload e reprodução de vídeo (Cloudflare Stream ou Mux, `expo-video`)
5. Fase 2: comunidades, sala sincronizada (LiveKit), descoberta de pessoas
6. Moderação, denúncia, proteção de menores e direitos autorais antes do lançamento público
