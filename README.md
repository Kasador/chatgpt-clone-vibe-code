# ChatGPT Clone - React Native App

A React Native mobile application that replicates the ChatGPT chat interface with modern styling and smooth user experience.

## Features

- 🤖 **Chat Interface**: Clean and intuitive chat UI similar to ChatGPT
- 💬 **Message Bubbles**: Distinct styling for user and AI messages
- ⏰ **Typing Indicator**: Shows when AI is "thinking" with animated dots
- 🎨 **Modern Design**: ChatGPT-inspired green and blue color scheme
- 📱 **Responsive**: Works on both iOS and Android devices
- 🔄 **Auto-scroll**: Automatically scrolls to latest messages
- 🧹 **Clear Chat**: Button to clear conversation history

## Tech Stack

- **React Native**: Mobile app framework
- **Expo**: Development platform
- **TypeScript**: Type safety and better development experience
- **React Hooks**: Modern state management
- **StyleSheet**: Native styling (NativeWind ready for future updates)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── MessageBubbleSimple.tsx
│   ├── ChatInputSimple.tsx
│   └── TypingIndicatorSimple.tsx
├── screens/            # App screens
│   └── ChatScreenSimple.tsx
├── hooks/              # Custom React hooks
│   └── useChat.ts
└── types/              # TypeScript type definitions
    └── index.ts
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   cd ChatGPTClone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on device/simulator**
   - **iOS**: Press `i` in the terminal or scan QR code with Camera app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

## How to Use

1. **Start Chatting**: Type a message in the input field at the bottom
2. **Send Message**: Tap the blue arrow button or press send
3. **View Responses**: The AI will respond with mock responses after a brief delay
4. **Clear Chat**: Tap the "Clear" button in the header to reset the conversation
5. **Auto-scroll**: Messages automatically scroll to show the latest content

## Customization

### Adding Real AI Integration

To connect to a real AI API (like OpenAI), modify the `useChat` hook in `src/hooks/useChat.ts`:

```typescript
// Replace the mock response with actual API call
const response = await fetch('YOUR_AI_API_ENDPOINT', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY',
  },
  body: JSON.stringify({ message: content }),
});
```

### Styling Modifications

- **Colors**: Update color values in StyleSheet objects
- **Message Bubbles**: Modify bubble styling in `MessageBubbleSimple.tsx`
- **Chat Input**: Customize input appearance in `ChatInputSimple.tsx`

### NativeWind Integration

The project is set up for NativeWind (Tailwind CSS for React Native). To use Tailwind classes:

1. Update components to use the NativeWind versions (files without "Simple" suffix)
2. Configure NativeWind properly in `babel.config.js` and `metro.config.js`
3. Use Tailwind classes instead of StyleSheet objects

## Development Commands

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser

## Future Enhancements

- 🤖 Real AI integration (OpenAI, Claude, etc.)
- 💾 Message persistence with AsyncStorage
- 🎨 Theme customization (dark/light mode)
- 📎 File attachment support
- 🔊 Voice message support
- 📱 Push notifications
- 🌐 Multi-language support

## Contributing

Feel free to submit issues, feature requests, and pull requests to improve this ChatGPT clone!

## License

MIT License - feel free to use this project for learning and development purposes.
