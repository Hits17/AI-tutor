import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, courseThemes } from '../../constants/theme';
import { courses } from '../../constants/courses';
import LessonCard from '../../components/LessonCard';
import ProgressBar from '../../components/ProgressBar';

export default function CourseDetail() {
    const { id } = useLocalSearchParams();
    const course = courses.find(c => c.id === id);

    if (!course) {
        return <Text style={{ color: '#fff' }}>Course not found</Text>;
    }

    const theme = courseThemes[id] || { gradient: 'blue', icon: 'book' };
    const gradientColors = colors.gradients[theme.gradient] || colors.gradients.blue;

    return (
        <View style={styles.container}>
            <Stack.Screen options={{
                headerTitle: '',
                headerTransparent: true,
                headerTintColor: '#fff',
            }} />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero Section */}
                <View style={styles.heroContainer}>
                    <LinearGradient
                        colors={[...gradientColors, colors.background.primary]}
                        style={styles.heroGradient}
                        start={{ x: 0.5, y: 0 }}
                        end={{ x: 0.5, y: 1 }}
                    >
                        <View style={styles.heroContent}>
                            <View style={styles.iconContainer}>
                                <Ionicons name={theme.icon} size={48} color="#fff" />
                            </View>
                            <Text style={styles.title}>{course.title}</Text>
                            <Text style={styles.description}>{course.description}</Text>

                            <View style={styles.statsRow}>
                                <View style={styles.stat}>
                                    <Ionicons name="time-outline" size={16} color="rgba(255,255,255,0.8)" />
                                    <Text style={styles.statText}>{course.duration}</Text>
                                </View>
                                <View style={styles.stat}>
                                    <Ionicons name="school-outline" size={16} color="rgba(255,255,255,0.8)" />
                                    <Text style={styles.statText}>{course.level}</Text>
                                </View>
                                <View style={styles.stat}>
                                    <Ionicons name="star-outline" size={16} color="rgba(255,255,255,0.8)" />
                                    <Text style={styles.statText}>4.9/5</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                <View style={styles.contentContainer}>
                    {/* Progress Section */}
                    <View style={styles.progressSection}>
                        <View style={styles.progressLabels}>
                            <Text style={styles.progressLabel}>Course Progress</Text>
                            <Text style={styles.progressValue}>0%</Text>
                        </View>
                        <ProgressBar progress={0} color={gradientColors[0]} />
                    </View>

                    {/* Lessons List */}
                    <View style={styles.lessonsList}>
                        <Text style={styles.sectionTitle}>Curriculum</Text>
                        {course.lessons.map((lesson, index) => (
                            <LessonCard
                                key={lesson.id}
                                lesson={lesson}
                                index={index}
                                courseId={id}
                                // Unlock first lesson for now
                                isLocked={false}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    heroContainer: {
        height: 380,
        width: '100%',
    },
    heroGradient: {
        flex: 1,
        paddingTop: 100,
        paddingHorizontal: spacing.lg,
    },
    heroContent: {
        alignItems: 'center',
        gap: spacing.md,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xs,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    title: {
        fontSize: typography.fontSize['3xl'],
        fontWeight: typography.fontWeight.bold,
        color: '#fff',
        textAlign: 'center',
    },
    description: {
        fontSize: typography.fontSize.base,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        lineHeight: 24,
    },
    statsRow: {
        flexDirection: 'row',
        gap: spacing.xl,
        marginTop: spacing.sm,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: borderRadius.full,
    },
    statText: {
        color: '#fff',
        fontWeight: typography.fontWeight.medium,
    },
    contentContainer: {
        flex: 1,
        marginTop: -40, // Overlap nicely
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        backgroundColor: colors.background.primary,
        padding: spacing.lg,
    },
    progressSection: {
        marginBottom: spacing.xl,
    },
    progressLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
    },
    progressLabel: {
        color: colors.text.secondary,
        fontWeight: typography.fontWeight.semibold,
    },
    progressValue: {
        color: colors.text.primary,
        fontWeight: typography.fontWeight.bold,
    },
    sectionTitle: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.text.primary,
        marginBottom: spacing.lg,
    },
});
