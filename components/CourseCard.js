import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { colors, spacing, borderRadius, shadows, typography, courseThemes } from '../constants/theme';
import { BlurView } from 'expo-blur';

export default function CourseCard({ course, index }) {
    // Get theme based on course ID or fallback
    const theme = courseThemes[course.id] || { gradient: 'blue', icon: 'book' };
    const gradientColors = colors.gradients[theme.gradient] || colors.gradients.blue;

    return (
        <Link href={`/course/${course.id}`} asChild>
            <Pressable style={({ pressed }) => [
                styles.container,
                pressed && styles.pressed
            ]}>
                <LinearGradient
                    colors={[colors.background.secondary, colors.background.tertiary]}
                    style={styles.cardContent}
                >
                    {/* Header with Icon and Gradient Background */}
                    <View style={styles.header}>
                        <LinearGradient
                            colors={gradientColors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.iconContainer}
                        >
                            <Ionicons name={theme.icon} size={24} color="#fff" />
                        </LinearGradient>
                        <View style={styles.badgeContainer}>
                            <Text style={styles.badgeText}>{course.level}</Text>
                        </View>
                    </View>

                    {/* Course Info */}
                    <View style={styles.content}>
                        <Text style={styles.title} numberOfLines={2}>{course.title}</Text>
                        <Text style={styles.description} numberOfLines={2}>{course.description}</Text>

                        <View style={styles.footer}>
                            <View style={styles.metaItem}>
                                <Ionicons name="time-outline" size={14} color={colors.text.tertiary} />
                                <Text style={styles.metaText}>{course.duration}</Text>
                            </View>
                            <View style={styles.metaItem}>
                                <Ionicons name="documents-outline" size={14} color={colors.text.tertiary} />
                                <Text style={styles.metaText}>{course.lessons.length} Lessons</Text>
                            </View>
                        </View>
                    </View>
                </LinearGradient>
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        marginBottom: spacing.lg,
        ...shadows.md,
        backgroundColor: colors.background.secondary,
        borderWidth: 1,
        borderColor: colors.border,
    },
    pressed: {
        opacity: 0.9,
        transform: [{ scale: 0.98 }],
    },
    cardContent: {
        padding: spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.md,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: borderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        ...shadows.glow('rgba(0,0,0,0.3)'),
    },
    badgeContainer: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
        backgroundColor: colors.background.cardHover,
        borderRadius: borderRadius.full,
        borderWidth: 1,
        borderColor: colors.border,
    },
    badgeText: {
        color: colors.text.secondary,
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.medium,
    },
    content: {
        gap: spacing.xs,
    },
    title: {
        color: colors.text.primary,
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        lineHeight: 24,
    },
    description: {
        color: colors.text.secondary,
        fontSize: typography.fontSize.sm,
        lineHeight: 20,
    },
    footer: {
        flexDirection: 'row',
        marginTop: spacing.md,
        gap: spacing.lg,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        color: colors.text.tertiary,
        fontSize: typography.fontSize.xs,
    },
});
