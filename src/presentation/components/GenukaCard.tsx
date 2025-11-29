import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '@/shared/constants';

interface GenukaCardProps {
    title: string;
    subtitle?: string;
    selected?: boolean;
    onPress?: () => void;
    children?: React.ReactNode;
    style?: ViewStyle;
}

export default function GenukaCard({
    title,
    subtitle,
    selected = false,
    onPress,
    children,
    style
}: GenukaCardProps) {
    return (
        <TouchableOpacity
            style={[styles.card, selected && styles.selectedCard, style]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.content}>
                {children}
                <View style={styles.textContainer}>
                    <Text style={[styles.title, selected && styles.selectedText]}>{title}</Text>
                    {subtitle && (
                        <Text style={[styles.subtitle, selected && styles.selectedText]}>{subtitle}</Text>
                    )}
                </View>
            </View>
            {selected && <View style={styles.checkMark} />}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    selectedCard: {
        borderColor: Colors.primary,
        backgroundColor: '#EEF2FF',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    textContainer: {
        marginLeft: 12,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    selectedText: {
        color: Colors.primary,
    },
    checkMark: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Colors.primary,
        marginLeft: 12,
    },
});
