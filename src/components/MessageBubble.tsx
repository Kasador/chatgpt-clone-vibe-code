import React from 'react';
import { View, Text } from 'react-native';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  
  return (
    <View className={`mb-4 ${isUser ? 'items-end' : 'items-start'}`}>
      <View className="flex-row max-w-[80%]">
        {!isUser && (
          <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center mr-2">
            <Text className="text-white text-xs font-bold">AI</Text>
          </View>
        )}
        
        <View className={`
          px-4 py-3 rounded-2xl
          ${isUser 
            ? 'bg-blue-500 rounded-br-md' 
            : 'bg-gray-200 rounded-bl-md'
          }
        `}>
          <Text className={`
            text-base leading-5
            ${isUser ? 'text-white' : 'text-gray-800'}
          `}>
            {message.content}
          </Text>
        </View>
        
        {isUser && (
          <View className="w-8 h-8 bg-blue-500 rounded-full items-center justify-center ml-2">
            <Text className="text-white text-xs font-bold">U</Text>
          </View>
        )}
      </View>
    </View>
  );
};
