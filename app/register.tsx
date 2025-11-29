import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GenukaInput, GenukaButton, PhoneInput, GenukaTextArea, GenukaSelect, GenukaCheckbox, type SelectOption } from '@/presentation/components';
import { Colors } from '@/shared/constants';
import { useAuthStore } from '@/data/stores';

const CURRENCIES: SelectOption[] = [
    { label: 'CFA Franc BEAC (FCFA — XAF)', value: 'XAF' },
    { label: 'US Dollar (USD)', value: 'USD' },
    { label: 'Euro (EUR)', value: 'EUR' },
    { label: 'British Pound (GBP)', value: 'GBP' },
    { label: 'Nigerian Naira (NGN)', value: 'NGN' },
    { label: 'South African Rand (ZAR)', value: 'ZAR' },
];

export default function RegisterScreen() {
    const router = useRouter();
    const { register, isLoading, error } = useAuthStore();
    const [currentStep, setCurrentStep] = useState(1);

    // Step 1 fields
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [countryCode, setCountryCode] = useState('+237');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');

    // Step 2 fields
    const [businessName, setBusinessName] = useState('');
    const [businessDescription, setBusinessDescription] = useState('');
    const [currency, setCurrency] = useState('XAF');
    const [affiliateCode, setAffiliateCode] = useState('');
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    const handleContinue = async () => {
        if (currentStep === 1) {
            setCurrentStep(2);
        } else {
            try {
                await register({
                    firstName,
                    lastName,
                    email,
                    phone: `${countryCode}${phone}`,
                    password,
                    passwordConfirmation,
                });
                router.replace('/onboarding');
            } catch (error: any) {
                Alert.alert(
                    'Registration Error',
                    error.data?.message || error.message || 'Failed to register. Please try again.'
                );
            }
        }
    };

    const handleLoginPress = () => {
        router.push('/login');
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.header}>
                        {/* Logo Genuka */}
                        <View style={styles.logoContainer}>
                            <View style={styles.logoBox}>
                                <Text style={styles.logoLetter}>G</Text>
                            </View>
                            <Text style={styles.logoText}>Genuka</Text>
                        </View>

                        <Text style={styles.title}>Register</Text>
                        <Text style={styles.subtitle}>
                            Hello, we are happy to have you in.{'\n'}
                            Welcome to Genuka ❤️
                        </Text>
                    </View>

                    {/* Step Indicator */}
                    <View style={styles.stepContainer}>
                        <View style={[styles.stepButton, currentStep === 1 && styles.stepButtonActive]}>
                            <Text style={[styles.stepText, currentStep === 1 && styles.stepTextActive]}>
                                Step 1
                            </Text>
                        </View>

                        <View style={styles.progressLineContainer}>
                            <View style={styles.progressLineBackground} />
                            <View
                                style={[
                                    styles.progressLineFill,
                                    { width: currentStep === 1 ? '0%' : '100%' }
                                ]}
                            />
                        </View>

                        <View style={[styles.stepButton, currentStep === 2 && styles.stepButtonActive]}>
                            <Text style={[styles.stepText, currentStep === 2 && styles.stepTextActive]}>
                                Step 2
                            </Text>
                        </View>
                    </View>

                    {/* Step 1 Form */}
                    {currentStep === 1 && (
                        <View style={styles.form}>
                            <GenukaInput
                                label="First Name"
                                placeholder="First Name"
                                value={firstName}
                                onChangeText={setFirstName}
                            />
                            <GenukaInput
                                label="Last Name"
                                placeholder="Last Name"
                                value={lastName}
                                onChangeText={setLastName}
                                required
                            />
                            <GenukaInput
                                label="Email"
                                placeholder="Email"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                required
                            />
                            <PhoneInput
                                label="Phone"
                                placeholder=""
                                value={phone}
                                onChangeText={setPhone}
                                countryCode={countryCode}
                                onChangeCountryCode={setCountryCode}
                            />
                            <GenukaInput
                                label="Password"
                                placeholder="Password"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                                required
                            />
                            <GenukaInput
                                label="Confirm Password"
                                placeholder="Confirm Password"
                                value={passwordConfirmation}
                                onChangeText={setPasswordConfirmation}
                                secureTextEntry
                                required
                            />

                            <Text style={styles.requiredText}>(*) Required fields</Text>

                            <GenukaButton
                                title="Continue"
                                onPress={handleContinue}
                                loading={false}
                                variant="primary"
                                style={styles.continueButton}
                            />
                        </View>
                    )}

                    {/* Step 2 Form */}
                    {currentStep === 2 && (
                        <View style={styles.form}>
                            <GenukaInput
                                label="Business Name"
                                placeholder="Business Name"
                                value={businessName}
                                onChangeText={setBusinessName}
                                required
                            />
                            <GenukaTextArea
                                label="Business description"
                                placeholder="Business description"
                                value={businessDescription}
                                onChangeText={setBusinessDescription}
                            />
                            <GenukaSelect
                                label="Currency"
                                value={currency}
                                onValueChange={setCurrency}
                                options={CURRENCIES}
                                placeholder="Select currency"
                            />
                            <GenukaInput
                                label="Affiliate"
                                placeholder="Enter an affiliate code"
                                value={affiliateCode}
                                onChangeText={setAffiliateCode}
                            />

                            <GenukaCheckbox
                                checked={agreedToTerms}
                                onToggle={() => setAgreedToTerms(!agreedToTerms)}
                                label="I agree to Genuka's Terms and conditions."
                                required
                            />

                            <Text style={styles.requiredText}>(*) Required fields</Text>

                            <GenukaButton
                                title="Register"
                                onPress={handleContinue}
                                loading={isLoading}
                                variant="primary"
                                style={styles.continueButton}
                            />
                        </View>
                    )}

                    <View style={styles.footer}>
                        <View style={styles.footerTextContainer}>
                            <Text style={styles.footerText}>Already have an account ? </Text>
                            <TouchableOpacity onPress={handleLoginPress}>
                                <Text style={styles.loginLink}>Login</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    logoBox: {
        width: 52,
        height: 52,
        backgroundColor: Colors.primary,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    logoLetter: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 28,
    },
    logoText: {
        fontSize: 26,
        fontWeight: '600',
        color: '#4B5563',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 24,
    },
    stepContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
        width: '100%',
    },
    stepButton: {
        paddingVertical: 10,
        paddingHorizontal: 24,
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        alignItems: 'center',
    },
    stepButtonActive: {
        backgroundColor: '#FDE68A', // Light yellow
    },
    stepText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#6B7280',
    },
    stepTextActive: {
        color: '#1F2937',
        fontWeight: '600',
    },
    progressLineContainer: {
        position: 'relative',
        flex: 1,
        height: 3,
        marginHorizontal: 16,
    },
    progressLineBackground: {
        position: 'absolute',
        height: 3,
        width: '100%',
        backgroundColor: '#E5E7EB',
        borderRadius: 2,
    },
    progressLineFill: {
        position: 'absolute',
        height: 3,
        backgroundColor: '#FDE68A',
        borderRadius: 2,
    },
    form: {
        width: '100%',
        marginBottom: 24,
    },
    requiredText: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 24,
    },
    continueButton: {
        marginBottom: 16,
    },
    placeholderText: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        marginVertical: 40,
    },
    footer: {
        alignItems: 'center',
        marginTop: 'auto',
    },
    footerTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 15,
        color: '#1F2937',
    },
    loginLink: {
        fontSize: 15,
        color: Colors.primary,
        textDecorationLine: 'underline',
        fontWeight: '600',
    },
});
