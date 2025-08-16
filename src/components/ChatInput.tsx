import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, KeyboardAvoidingView, Platform } from 'react-native';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="bg-white border-t border-gray-200"
    >
      <View className="flex-row items-center px-4 py-3">
        <TextInput
          className="flex-1 border border-gray-300 rounded-full px-4 py-3 mr-2 text-base"
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message..."
          multiline
          maxHeight={100}
          editable={!disabled}
        />
        <TouchableOpacity
          className={`rounded-full w-12 h-12 items-center justify-center ${
            message.trim() && !disabled ? 'bg-blue-500' : 'bg-gray-300'
          }`}
          onPress={handleSend}
          disabled={disabled || !message.trim()}
        >
          <Text className="text-white font-bold text-lg">→</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};
