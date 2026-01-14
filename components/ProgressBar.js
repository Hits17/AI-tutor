import { View, StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { colors, borderRadius } from '../constants/theme';

export default function ProgressBar({ progress = 0, color = colors.success, height = 6 }) {
    const widthAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(widthAnim, {
            toValue: progress,
            duration: 1000,
            useNativeDriver: false,
        }).start();
    }, [progress]);

    const width = widthAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
    });

    return (
        <View style={[styles.container, { height }]}>
            <Animated.View
                style={[
                    styles.fill,
                    {
                        width,
                        backgroundColor: color,
                        borderRadius: height / 2
                    }
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: borderRadius.full,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
    },
});
