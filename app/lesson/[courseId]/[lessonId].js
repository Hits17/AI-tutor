import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, courseThemes } from '../../../constants/theme';
import { courses } from '../../../constants/courses';
import { LinearGradient } from 'expo-linear-gradient';

export default function LessonViewer() {
    const { courseId, lessonId } = useLocalSearchParams();
    const router = useRouter();

    const course = courses.find(c => c.id === courseId);
    const lessonIndex = course?.lessons.findIndex(l => l.id === lessonId);
    const lesson = course?.lessons[lessonIndex];

    if (!lesson) return null;

    const theme = courseThemes[courseId] || { gradient: 'blue' };
    const gradientColors = colors.gradients[theme.gradient] || colors.gradients.blue;

    const nextLesson = course.lessons[lessonIndex + 1];

    const handleLinkPress = (url) => {
        Linking.openURL(url);
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{
                title: lesson.type?.toUpperCase() || 'LESSON',
                headerStyle: { backgroundColor: colors.background.secondary },
                headerTintColor: colors.text.primary,
                headerBackTitle: 'Course',
            }} />

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>

                {/* Main Content Area */}
                <View style={styles.card}>
                    {/* Simple Markdown-like renderer for now */}
                    {lesson.content.split('\n').map((line, index) => {
                        if (line.startsWith('### ')) {
                            return <Text key={index} style={styles.h3}>{line.replace('### ', '')}</Text>;
                        } else if (line.startsWith('* ')) {
                            return (
                                <View key={index} style={styles.bulletItem}>
                                    <View style={[styles.bullet, { backgroundColor: gradientColors[0] }]} />
                                    <Text style={styles.bulletText}>{line.replace('* ', '')}</Text>
                                </View>
                            );
                        } else if (line.trim() === '') {
                            return <View key={index} style={{ height: 10 }} />;
                        } else {
                            return <Text key={index} style={styles.paragraph}>{line}</Text>;
                        }
                    })}
                </View>

                {/* Resources Section */}
                {lesson.resources && lesson.resources.length > 0 && (
                    <View style={styles.resourcesSection}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']}
                            style={styles.resourcesCard}
                        >
                            <View style={styles.resourceHeader}>
                                <Ionicons name="library-outline" size={24} color={gradientColors[0]} />
                                <Text style={styles.resourceTitle}>Deep Dive Resources</Text>
                            </View>
                            <Text style={styles.resourceSubtitle}>Verified papers & articles to master this topic.</Text>

                            <View style={styles.resourceList}>
                                {lesson.resources.map((resource, idx) => (
                                    <TouchableOpacity
                                        key={idx}
                                        style={styles.resourceItem}
                                        onPress={() => handleLinkPress(resource.url)}
                                    >
                                        <View style={styles.resourceIconBg}>
                                            <Ionicons name="link-outline" size={16} color="#fff" />
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.linkTitle} numberOfLines={2}>{resource.title}</Text>
                                            <Text style={styles.linkUrl} numberOfLines={1}>{resource.url}</Text>
                                        </View>
                                        <Ionicons name="open-outline" size={16} color={colors.text.tertiary} />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </LinearGradient>
                    </View>
                )}

                {/* Next Lesson Button */}
                {nextLesson ? (
                    <TouchableOpacity
                        style={styles.nextButton}
                        onPress={() => router.push(`/lesson/${courseId}/${nextLesson.id}`)}
                    >
                        <LinearGradient
                            colors={gradientColors}
                            style={styles.nextGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={styles.nextButtonText}>Next Lesson</Text>
                            <Ionicons name="arrow-forward" size={20} color="#fff" />
                        </LinearGradient>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        style={styles.nextButton}
                        onPress={() => router.back()}
                    >
                        <LinearGradient
                            colors={colors.gradients.green}
                            style={styles.nextGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={styles.nextButtonText}>Complete Course</Text>
                            <Ionicons name="checkmark-circle" size={20} color="#fff" />
                        </LinearGradient>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    content: {
        padding: spacing.lg,
        paddingBottom: 40,
    },
    lessonTitle: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.text.primary,
        marginBottom: spacing.xl,
    },
    card: {
        marginBottom: spacing.xl,
    },
    h3: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.text.primary,
        marginTop: spacing.lg,
        marginBottom: spacing.sm,
    },
    paragraph: {
        fontSize: typography.fontSize.base,
        color: colors.text.secondary,
        lineHeight: 24,
        marginBottom: spacing.xs,
    },
    bulletItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: spacing.sm,
        paddingLeft: spacing.sm,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginTop: 8,
        marginRight: spacing.md,
    },
    bulletText: {
        flex: 1,
        fontSize: typography.fontSize.base,
        color: colors.text.secondary,
        lineHeight: 22,
    },
    resourcesSection: {
        marginBottom: spacing.xl,
    },
    resourcesCard: {
        padding: spacing.lg,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    resourceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        marginBottom: spacing.xs,
    },
    resourceTitle: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.text.primary,
    },
    resourceSubtitle: {
        fontSize: typography.fontSize.sm,
        color: colors.text.secondary,
        marginBottom: spacing.lg,
    },
    resourceList: {
        gap: spacing.md,
    },
    resourceItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: spacing.md,
        borderRadius: borderRadius.md,
        gap: spacing.md,
    },
    resourceIconBg: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    linkTitle: {
        color: colors.text.primary,
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.medium,
        marginBottom: 2,
    },
    linkUrl: {
        color: colors.text.tertiary,
        fontSize: 10,
    },
    nextButton: {
        marginTop: spacing.md,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        ...borderRadius.shadows?.md,
    },
    nextGradient: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: spacing.lg,
        gap: spacing.sm,
    },
    nextButtonText: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.bold,
        color: '#fff',
    },
});
