import React, { useRef, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { MessageBubble } from '../components/MessageBubble';
import { ChatInput } from '../components/ChatInput';
import { TypingIndicator } from '../components/TypingIndicator';
import { useChat } from '../hooks/useChat';

export const ChatScreen: React.FC = () => {
  const { messages, isLoading, sendMessage, clearChat } = useChat();
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages, isLoading]);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-green-500 px-4 py-3 flex-row items-center justify-between">
        <Text className="text-white text-xl font-bold">ChatGPT Clone</Text>
        <TouchableOpacity
          onPress={clearChat}
          className="bg-green-600 px-3 py-1 rounded-full"
        >
          <Text className="text-white text-sm">Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        className="flex-1 px-4 py-4"
        showsVerticalScrollIndicator={false}
      >
        {messages.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-gray-500 text-center text-lg mb-4">
              Welcome to ChatGPT Clone!
            </Text>
            <Text className="text-gray-400 text-center">
              Send a message to start the conversation
            </Text>
          </View>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && <TypingIndicator />}
          </>
        )}
      </ScrollView>

      {/* Input */}
      <ChatInput onSendMessage={sendMessage} disabled={isLoading} />
    </SafeAreaView>
  );
};
