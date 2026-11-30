import { View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ChatThread } from '../../components/ChatThread';
import { chats } from '../../data/mock';

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chat = chats.find((c) => c.id === id) ?? chats[0];
  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: chat.name }} />
      <ChatThread initial={[{ id: '1', author: chat.name, text: chat.last }]} />
    </View>
  );
}
