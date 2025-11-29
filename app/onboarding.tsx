import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/shared/constants';
import Step1Source from '../src/presentation/components/onboarding/Step1Source';
import Step2Company from '../src/presentation/components/onboarding/Step2Company';
import Step3Team from '../src/presentation/components/onboarding/Step3Team';
import Step4Features from '../src/presentation/components/onboarding/Step4Features';

export default function OnboardingScreen() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({});

    const handleNext = (stepData: any) => {
        setFormData({ ...formData, ...stepData });
        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
        } else {
            router.replace('/(tabs)');
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        } else {
            router.back();
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1Source onNext={handleNext} />;
            case 2:
                return <Step2Company onNext={handleNext} />;
            case 3:
                return <Step3Team onNext={handleNext} />;
            case 4:
                return <Step4Features onNext={handleNext} />;
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>
                <View style={styles.progressContainer}>
                    <View style={[styles.progressBar, { width: `${(currentStep / 4) * 100}%` }]} />
                </View>
            </View>

            <View style={styles.content}>
                {renderStep()}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    backButton: {
        padding: 8,
        marginRight: 16,
    },
    progressContainer: {
        flex: 1,
        height: 4,
        backgroundColor: Colors.surface,
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: Colors.primary,
    },
    content: {
        flex: 1,
    },
});
