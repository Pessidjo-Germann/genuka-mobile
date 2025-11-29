import { TouchableOpacity, View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/shared/constants';

interface GenukaCheckboxProps {
    checked: boolean;
    onToggle: () => void;
    label?: string;
    required?: boolean;
    error?: string;
    style?: ViewStyle;
}

export default function GenukaCheckbox({
    checked,
    onToggle,
    label,
    required,
    error,
    style
}: GenukaCheckboxProps) {
    return (
        <View style={[styles.container, style]}>
            <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={onToggle}
                activeOpacity={0.7}
            >
                <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                    {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                </View>
                {label && (
                    <Text style={styles.label}>
                        {label}
                        {required && <Text style={styles.required}>*</Text>}
                    </Text>
                )}
            </TouchableOpacity>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        width: '100%',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 2,
        borderColor: '#E5E7EB',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        backgroundColor: '#FFFFFF',
    },
    checkboxChecked: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    label: {
        flex: 1,
        fontSize: 14,
        color: '#6B7280',
        lineHeight: 20,
    },
    required: {
        color: '#EF4444',
    },
    errorText: {
        color: Colors.error,
        fontSize: 12,
        marginTop: 4,
        marginLeft: 32,
    },
});
