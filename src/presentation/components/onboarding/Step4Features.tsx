import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GenukaButton from '../GenukaButton';
import { Colors } from '@/shared/constants';

const FEATURES = [
    { id: 'ecommerce', title: 'E-commerce', icon: 'cart' as const },
    { id: 'sales', title: 'Sales & Invoicing', icon: 'receipt' as const },
    { id: 'expenses', title: 'Bills & Expenses', icon: 'wallet' as const },
    { id: 'accounting', title: 'Accounting & Taxes', icon: 'calculator' as const },
    { id: 'crm', title: 'CRM', icon: 'people-circle' as const },
    { id: 'inventory', title: 'Inventory', icon: 'cube' as const },
];

interface Step4FeaturesProps {
    onNext: (data: { features: string[] }) => void;
}

export default function Step4Features({ onNext }: Step4FeaturesProps) {
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

    const toggleFeature = (id: string) => {
        if (selectedFeatures.includes(id)) {
            setSelectedFeatures(selectedFeatures.filter(item => item !== id));
        } else {
            setSelectedFeatures([...selectedFeatures, id]);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>What features do you need?</Text>
            <Text style={styles.subtitle}>Select all that apply</Text>

            <FlatList
                data={FEATURES}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const isSelected = selectedFeatures.includes(item.id);
                    return (
                        <TouchableOpacity
                            style={[styles.card, isSelected && styles.selectedCard]}
                            onPress={() => toggleFeature(item.id)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name={item.icon}
                                    size={24}
                                    color={isSelected ? Colors.primary : Colors.textSecondary}
                                />
                            </View>
                            <Text style={[styles.cardTitle, isSelected && styles.selectedText]}>
                                {item.title}
                            </Text>
                            <View style={styles.checkbox}>
                                {isSelected && <Ionicons name="checkmark" size={16} color="#FFF" />}
                            </View>
                        </TouchableOpacity>
                    );
                }}
                contentContainerStyle={styles.listContent}
            />

            <View style={styles.footer}>
                <GenukaButton
                    title="Finish"
                    onPress={() => onNext({ features: selectedFeatures })}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginBottom: 24,
    },
    listContent: {
        paddingBottom: 80,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    selectedCard: {
        borderColor: Colors.primary,
        backgroundColor: '#EEF2FF',
    },
    iconContainer: {
        marginRight: 16,
    },
    cardTitle: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: Colors.text,
    },
    selectedText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 24,
        left: 24,
        right: 24,
    },
});
