import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { colors } from '../constants/theme';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [loaded] = useFonts({
        // We'd load custom fonts here, but strictly relying on system fonts for now as per plan
        // If we added a font like Inter, it would go here.
    });

    useEffect(() => {
        if (loaded) {
            SplashScreen.hideAsync();
        }
    }, [loaded]);

    if (!loaded) {
        return null;
    }

    const navTheme = {
        ...DarkTheme,
        colors: {
            ...DarkTheme.colors,
            background: colors.background.primary,
            card: colors.background.secondary,
            text: colors.text.primary,
            border: colors.border,
        },
    };

    return (
        <ThemeProvider value={navTheme}>
            <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
                <Stack
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: colors.background.secondary,
                        },
                        headerTintColor: colors.text.primary,
                        headerTitleStyle: {
                            fontWeight: 'bold',
                        },
                        headerShadowVisible: false,
                        contentStyle: {
                            backgroundColor: colors.background.primary,
                        },
                    }}
                >
                    <Stack.Screen name="index" options={{ headerShown: false }} />
                    <Stack.Screen name="course/[id]" options={{ title: 'Course Details', headerBackTitle: 'Back' }} />
                    <Stack.Screen name="lesson/[courseId]/[lessonId]" options={{ title: 'Lesson', presentation: 'modal' }} />
                    <Stack.Screen name="tutor" options={{ title: 'AI Tutor', presentation: 'modal' }} />
                </Stack>
                <StatusBar style="light" />
            </View>
        </ThemeProvider>
    );
}
