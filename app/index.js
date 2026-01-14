import { View, Text, ScrollView, StyleSheet, SafeAreaView, Pressable, Platform } from 'react-native';
import { Stack, Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../constants/theme';
import { courses } from '../constants/courses';
import CourseCard from '../components/CourseCard';

export default function Home() {
    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header Section */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Welcome back,</Text>
                        <Text style={styles.title}>What will you learn today?</Text>
                    </View>
                    <Link href="/tutor" asChild>
                        <Pressable style={({ pressed }) => [styles.tutorButton, pressed && styles.tutorButtonPressed]}>
                            <LinearGradient
                                colors={colors.gradients.purple}
                                style={styles.tutorButtonGradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Ionicons name="chatbubble-ellipses-outline" size={24} color="#fff" />
                            </LinearGradient>
                        </Pressable>
                    </Link>
                </View>

                {/* Featured / Progress Section (Placeholder for now) */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Your Progress</Text>
                    <View style={styles.progressCard}>
                        <View style={styles.progressInfo}>
                            <View>
                                <Text style={styles.progressTitle}>Introduction to AI</Text>
                                <Text style={styles.progressSubtitle}>2/6 Lessons Completed</Text>
                            </View>
                            <Text style={styles.percentage}>33%</Text>
                        </View>
                        {/* Simple progress bar representation */}
                        <View style={styles.progressBarBg}>
                            <LinearGradient
                                colors={colors.gradients.blue}
                                style={[styles.progressBarFill, { width: '33%' }]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            />
                        </View>
                    </View>
                </View>

                {/* Course Catalog */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Browse Courses</Text>
                    <View style={styles.courseList}>
                        {courses.map((course, index) => (
                            <CourseCard key={course.id} course={course} index={index} />
                        ))}
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    scrollContent: {
        padding: spacing.lg,
        paddingTop: Platform.OS === 'android' ? spacing.xl + spacing.lg : spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    greeting: {
        color: colors.text.secondary,
        fontSize: typography.fontSize.base,
        marginBottom: spacing.xs,
    },
    title: {
        color: colors.text.primary,
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        width: '80%',
    },
    tutorButton: {
        ...shadows.glow(colors.gradients.purple[0]),
    },
    tutorButtonPressed: {
        transform: [{ scale: 0.95 }],
        opacity: 0.9,
    },
    tutorButtonGradient: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    section: {
        marginBottom: spacing['2xl'],
    },
    sectionTitle: {
        color: colors.text.primary,
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        marginBottom: spacing.lg,
    },
    progressCard: {
        backgroundColor: colors.background.secondary,
        padding: spacing.lg,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
        borderColor: colors.border,
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    progressTitle: {
        color: colors.text.primary,
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
        marginBottom: 4,
    },
    progressSubtitle: {
        color: colors.text.secondary,
        fontSize: typography.fontSize.sm,
    },
    percentage: {
        color: colors.info,
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
    },
    progressBarBg: {
        height: 8,
        backgroundColor: colors.background.tertiary,
        borderRadius: borderRadius.full,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: borderRadius.full,
    },
    courseList: {
        gap: spacing.md,
    },
});
