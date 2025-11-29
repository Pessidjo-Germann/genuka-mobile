import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GenukaCard from '../GenukaCard';
import GenukaButton from '../GenukaButton';
import { Colors } from '@/shared/constants';

type TeamSize = 'alone' | 'team';
type StoreCount = 'one' | 'multiple';

interface Step3TeamProps {
    onNext: (data: { teamSize: TeamSize | null; storeCount: StoreCount | null }) => void;
}

export default function Step3Team({ onNext }: Step3TeamProps) {
    const [teamSize, setTeamSize] = useState<TeamSize | null>(null);
    const [storeCount, setStoreCount] = useState<StoreCount | null>(null);

    const isValid = teamSize && storeCount;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>How do you work?</Text>
                <Text style={styles.subtitle}>Help us customize your experience</Text>

                <Text style={styles.sectionTitle}>Do you have a team?</Text>
                <GenukaCard
                    title="No, I am alone for now"
                    selected={teamSize === 'alone'}
                    onPress={() => setTeamSize('alone')}
                >
                    <View style={styles.iconContainer}>
                        <Ionicons name="person" size={24} color={teamSize === 'alone' ? Colors.primary : Colors.textSecondary} />
                    </View>
                </GenukaCard>
                <GenukaCard
                    title="Yes, I have a team"
                    selected={teamSize === 'team'}
                    onPress={() => setTeamSize('team')}
                >
                    <View style={styles.iconContainer}>
                        <Ionicons name="people" size={24} color={teamSize === 'team' ? Colors.primary : Colors.textSecondary} />
                    </View>
                </GenukaCard>

                <View style={styles.spacer} />

                <Text style={styles.sectionTitle}>Do you have multiple stores?</Text>
                <GenukaCard
                    title="No, I only have one point of sale"
                    selected={storeCount === 'one'}
                    onPress={() => setStoreCount('one')}
                >
                    <View style={styles.iconContainer}>
                        <Ionicons name="storefront" size={24} color={storeCount === 'one' ? Colors.primary : Colors.textSecondary} />
                    </View>
                </GenukaCard>
                <GenukaCard
                    title="Yes, I have multiple stores"
                    selected={storeCount === 'multiple'}
                    onPress={() => setStoreCount('multiple')}
                >
                    <View style={styles.iconContainer}>
                        <Ionicons name="business" size={24} color={storeCount === 'multiple' ? Colors.primary : Colors.textSecondary} />
                    </View>
                </GenukaCard>

            </ScrollView>

            <View style={styles.footer}>
                <GenukaButton
                    title="Continue"
                    onPress={() => onNext({ teamSize, storeCount })}
                    disabled={!isValid}
                    style={!isValid && styles.disabledButton}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 100,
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
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 12,
    },
    iconContainer: {
        marginRight: 12,
    },
    spacer: {
        height: 24,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        backgroundColor: Colors.background,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    disabledButton: {
        opacity: 0.5,
    },
});
