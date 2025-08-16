import React, { useRef, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { MessageBubble } from '../components/MessageBubbleSimple';
import { ChatInput } from '../components/ChatInputSimple';
import { TypingIndicator } from '../components/TypingIndicatorSimple';
import { ConnectionStatus } from '../components/ConnectionStatus';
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
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ChatGPT Clone</Text>
        <TouchableOpacity
          onPress={clearChat}
          style={styles.clearButton}
        >
          <Text style={styles.clearButtonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
      >
        {messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.welcomeText}>
              Welcome to ChatGPT Clone!
            </Text>
            <Text style={styles.instructionText}>
              Send a message to start the conversation
            </Text>
            <View style={styles.statusContainer}>
              <ConnectionStatus />
            </View>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#059669',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 14,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    color: '#6B7280',
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 16,
  },
  instructionText: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
  statusContainer: {
    marginTop: 20,
  },
});
