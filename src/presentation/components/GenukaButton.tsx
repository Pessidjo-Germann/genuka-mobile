import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '@/shared/constants';

interface GenukaButtonProps {
    onPress: () => void;
    title: string;
    variant?: 'primary' | 'secondary';
    loading?: boolean;
    style?: ViewStyle;
}

export default function GenukaButton({
    onPress,
    title,
    variant = 'primary',
    loading = false,
    style
}: GenukaButtonProps) {
    const isPrimary = variant === 'primary';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isPrimary ? styles.primaryButton : styles.secondaryButton,
                style
            ]}
            onPress={onPress}
            disabled={loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={isPrimary ? '#FFF' : Colors.primary} />
            ) : (
                <Text style={[styles.text, isPrimary ? styles.primaryText : styles.secondaryText]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    primaryButton: {
        backgroundColor: Colors.primary,
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    text: {
        fontSize: 17,
        fontWeight: '600',
    },
    primaryText: {
        color: '#FFFFFF',
    },
    secondaryText: {
        color: Colors.text,
    },
});
