import { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GenukaCard from '../GenukaCard';
import GenukaButton from '../GenukaButton';
import { Colors } from '@/shared/constants';

const SOURCES = [
    { id: 'facebook', title: 'Facebook', icon: 'logo-facebook' as const },
    { id: 'instagram', title: 'Instagram', icon: 'logo-instagram' as const },
    { id: 'google', title: 'Google', icon: 'logo-google' as const },
    { id: 'friend', title: 'A friend', icon: 'people' as const },
    { id: 'other', title: 'Other', icon: 'ellipsis-horizontal' as const },
];

interface Step1SourceProps {
    onNext: (data: { source: string | null }) => void;
}

export default function Step1Source({ onNext }: Step1SourceProps) {
    const [selectedSource, setSelectedSource] = useState<string | null>(null);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Where did you hear about us?</Text>
            <Text style={styles.subtitle}>Select an option to continue</Text>

            <FlatList
                data={SOURCES}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <GenukaCard
                        title={item.title}
                        selected={selectedSource === item.id}
                        onPress={() => setSelectedSource(item.id)}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name={item.icon} size={24} color={selectedSource === item.id ? Colors.primary : Colors.textSecondary} />
                        </View>
                    </GenukaCard>
                )}
                contentContainerStyle={styles.listContent}
            />

            <View style={styles.footer}>
                <GenukaButton
                    title="Continue"
                    onPress={() => onNext({ source: selectedSource })}
                    disabled={!selectedSource}
                    style={!selectedSource && styles.disabledButton}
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
    iconContainer: {
        marginRight: 12,
    },
    footer: {
        position: 'absolute',
        bottom: 24,
        left: 24,
        right: 24,
    },
    disabledButton: {
        opacity: 0.5,
    },
});
