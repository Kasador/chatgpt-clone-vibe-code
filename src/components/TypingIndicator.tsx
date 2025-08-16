import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

export const TypingIndicator: React.FC = () => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev.length >= 3) return '';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <View className="mb-4 items-start">
      <View className="flex-row max-w-[80%]">
        <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center mr-2">
          <Text className="text-white text-xs font-bold">AI</Text>
        </View>
        
        <View className="px-4 py-3 rounded-2xl bg-gray-200 rounded-bl-md">
          <Text className="text-gray-800 text-base">
            Typing{dots}
          </Text>
        </View>
      </View>
    </View>
  );
};
