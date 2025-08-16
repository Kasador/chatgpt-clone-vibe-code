import { StatusBar } from 'expo-status-bar';
import { ChatScreen } from './src/screens/ChatScreenSimple';

export default function App() {
  return (
    <>
      <ChatScreen />
      <StatusBar style="auto" />
    </>
  );
}
