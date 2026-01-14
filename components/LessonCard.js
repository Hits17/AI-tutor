import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { colors, spacing, borderRadius, typography } from '../constants/theme';

export default function LessonCard({ lesson, index, courseId, isLocked = false }) {
    return (
        <Link href={`/lesson/${courseId}/${lesson.id}`} asChild disabled={isLocked}>
            <Pressable
                style={({ pressed }) => [
                    styles.container,
                    pressed && !isLocked && styles.pressed,
                    isLocked && styles.locked
                ]}
            >
                <View style={styles.numberContainer}>
                    {isLocked ? (
                        <Ionicons name="lock-closed" size={16} color={colors.text.tertiary} />
                    ) : (
                        <Text style={styles.number}>{index + 1}</Text>
                    )}
                </View>

                <View style={styles.content}>
                    <Text style={[styles.title, isLocked && styles.textLocked]}>{lesson.title}</Text>
                    <View style={styles.meta}>
                        <View style={styles.tag}>
                            <Text style={styles.tagText}>{lesson.type.toUpperCase()}</Text>
                        </View>
                        {lesson.resources && (
                            <View style={styles.resourceTag}>
                                <Ionicons name="book-outline" size={12} color={colors.info} />
                                <Text style={styles.resourceText}>{lesson.resources.length} Resources</Text>
                            </View>
                        )}
                    </View>
                </View>

                <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={isLocked ? colors.text.tertiary : colors.text.secondary}
                />
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
        backgroundColor: colors.background.secondary,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
    },
    pressed: {
        backgroundColor: colors.background.tertiary,
    },
    locked: {
        opacity: 0.6,
    },
    numberContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    number: {
        color: colors.text.secondary,
        fontWeight: 'bold',
        fontSize: typography.fontSize.sm,
    },
    content: {
        flex: 1,
        gap: 4,
    },
    title: {
        color: colors.text.primary,
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
    },
    textLocked: {
        color: colors.text.secondary,
    },
    meta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    tag: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    tagText: {
        color: colors.text.tertiary,
        fontSize: 10,
        fontWeight: 'bold',
    },
    resourceTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    resourceText: {
        color: colors.info,
        fontSize: 10,
    }
});
