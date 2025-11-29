import { View, TextInput, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/shared/constants';

interface GenukaTextAreaProps {
    label?: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    error?: string;
    required?: boolean;
    numberOfLines?: number;
    style?: ViewStyle;
}

export default function GenukaTextArea({
    label,
    value,
    onChangeText,
    placeholder,
    error,
    required,
    numberOfLines = 4,
    style
}: GenukaTextAreaProps) {
    return (
        <View style={[styles.container, style]}>
            {label && (
                <Text style={styles.label}>
                    {label}
                    {required && <Text style={styles.required}>*</Text>}
                </Text>
            )}
            <TextInput
                style={[styles.input, error && styles.inputError]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#A0A0A0"
                multiline
                numberOfLines={numberOfLines}
                textAlignVertical="top"
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        width: '100%',
    },
    label: {
        fontSize: 15,
        fontWeight: '400',
        color: '#6B7280',
        marginBottom: 8,
    },
    required: {
        color: '#EF4444',
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: Colors.text,
        minHeight: 100,
    },
    inputError: {
        borderColor: Colors.error,
    },
    errorText: {
        color: Colors.error,
        fontSize: 12,
        marginTop: 4,
    },
});
