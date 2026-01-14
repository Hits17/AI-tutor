import { View, Text, StyleSheet, TextInput, FlatList, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef } from 'react';
import { colors, spacing, borderRadius, typography } from '../constants/theme';
import { BlurView } from 'expo-blur';

export default function TutorChat() {
    const [messages, setMessages] = useState([
        { id: '1', text: "Hello! I'm your AI Tutor. I can help you understand any concept from the courses, suggest more research papers, or quiz you on what you've learned. What would you like to discuss?", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const flatListRef = useRef(null);

    const sendMessage = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "That's a great question! Based on your current progress in Machine Learning, you might find the paper 'Attention Is All You Need' relevant here.",
                "Let me explain that simply. Neural networks work by adjusting weights through backpropagation. Would you like a verified resource for this?",
                "Correct! You're making excellent progress. Should we move on to the next topic in Generative AI?",
                "I found a great study from MIT that covers this exact topic. Let me add it to your reading list!"
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const aiMsg = { id: (Date.now() + 1).toString(), text: randomResponse, sender: 'ai' };
            setMessages(prev => [...prev, aiMsg]);
        }, 1000);
    };

    const renderMessage = ({ item }) => (
        <View style={[
            styles.messageWrapper,
            item.sender === 'user' ? styles.userWrapper : styles.aiWrapper
        ]}>
            {item.sender === 'ai' && (
                <LinearGradient
                    colors={colors.gradients.purple}
                    style={styles.avatar}
                >
                    <Ionicons name="logo-electron" size={16} color="#fff" />
                </LinearGradient>
            )}
            <View style={[
                styles.messageBubble,
                item.sender === 'user' ? styles.userBubble : styles.aiBubble
            ]}>
                <Text style={styles.messageText}>{item.text}</Text>
            </View>
        </View>
    );

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
            <Stack.Screen options={{
                headerTitle: 'AI Tutor',
                headerStyle: { backgroundColor: colors.background.secondary },
                headerBlurEffect: 'dark',
            }} />

            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
            />

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={input}
                    onChangeText={setInput}
                    placeholder="Ask anything about AI..."
                    placeholderTextColor={colors.text.tertiary}
                    cursorColor={colors.info}
                />
                <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                    <LinearGradient
                        colors={colors.gradients.purple}
                        style={styles.sendGradient}
                    >
                        <Ionicons name="arrow-up" size={20} color="#fff" />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    listContent: {
        padding: spacing.lg,
        paddingBottom: spacing.xl,
    },
    messageWrapper: {
        flexDirection: 'row',
        marginBottom: spacing.lg,
        alignItems: 'flex-end',
        gap: spacing.sm,
    },
    userWrapper: {
        justifyContent: 'flex-end',
    },
    aiWrapper: {
        justifyContent: 'flex-start',
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    messageBubble: {
        maxWidth: '80%',
        padding: spacing.md,
        borderRadius: 20,
    },
    userBubble: {
        backgroundColor: '#3b3b5c',
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: colors.background.secondary,
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: colors.border,
    },
    messageText: {
        color: colors.text.primary,
        fontSize: typography.fontSize.base,
        lineHeight: 22,
    },
    inputContainer: {
        padding: spacing.lg,
        backgroundColor: colors.background.secondary,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    input: {
        flex: 1,
        height: 48,
        backgroundColor: colors.background.primary,
        borderRadius: borderRadius.full,
        paddingHorizontal: spacing.lg,
        color: colors.text.primary,
        fontSize: typography.fontSize.base,
        borderWidth: 1,
        borderColor: colors.border,
    },
    sendButton: {
        borderRadius: borderRadius.full,
        overflow: 'hidden',
    },
    sendGradient: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
