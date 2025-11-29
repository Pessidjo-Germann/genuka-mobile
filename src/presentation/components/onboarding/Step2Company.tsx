import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import GenukaInput from '../GenukaInput';
import GenukaButton from '../GenukaButton';
import { Colors } from '@/shared/constants';

interface Step2CompanyProps {
    onNext: (data: { address: string; city: string; country: string; zipCode: string }) => void;
}

export default function Step2Company({ onNext }: Step2CompanyProps) {
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('Cameroon'); // Default for now
    const [zipCode, setZipCode] = useState('');

    const isValid = address.length > 0 && city.length > 0 && zipCode.length > 0;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Tell us about your company</Text>
                <Text style={styles.subtitle}>We need a few details to set up your account</Text>

                <GenukaInput
                    label="Address"
                    placeholder="123 Main St"
                    value={address}
                    onChangeText={setAddress}
                />

                <GenukaInput
                    label="City"
                    placeholder="Paris"
                    value={city}
                    onChangeText={setCity}
                />

                <GenukaInput
                    label="Country"
                    placeholder="Select Country"
                    value={country}
                    onChangeText={setCountry}
                />

                <GenukaInput
                    label="Zip Code"
                    placeholder="75001"
                    value={zipCode}
                    onChangeText={setZipCode}
                    keyboardType="numeric"
                />
            </ScrollView>

            <View style={styles.footer}>
                <GenukaButton
                    title="Continue"
                    onPress={() => onNext({ address, city, country, zipCode })}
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
        marginBottom: 24,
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
