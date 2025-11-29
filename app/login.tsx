import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GenukaInput, GenukaButton } from '@/presentation/components';
import { Colors } from '@/shared/constants';
import { useAuthStore } from '@/data/stores';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { login, isLoading } = useAuthStore();

    const handleLogin = async () => {
        try {
            await login(email, password);
            router.replace('/onboarding');
        } catch (error) {
            console.error('Login failed:', error);
        }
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

                        <Text style={styles.title}>Login</Text>
                    </View>

                    <View style={styles.form}>
                        <GenukaInput
                            label="Email"
                            placeholder="Email"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            required
                        />
                        <GenukaInput
                            label="Password"
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            required
                        />

                        <TouchableOpacity style={styles.forgotPasswordContainer}>
                            <Text style={styles.forgotPasswordText}>
                                You have forgotten your password ? <Text style={styles.resetLink}>reset your password</Text>
                            </Text>
                        </TouchableOpacity>

                        <GenukaButton
                            title="Login"
                            onPress={handleLogin}
                            loading={isLoading}
                            variant="primary"
                            style={styles.loginButton}
                        />

                        <View style={styles.dividerContainer}>
                            <View style={styles.dividerLine} />
                            <Text style={styles.dividerText}>or</Text>
                            <View style={styles.dividerLine} />
                        </View>

                        <TouchableOpacity style={styles.companyCodeButton}>
                            <Text style={styles.companyCodeText}>Company Code + PIN</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Don't have an account yet ?</Text>
                        <TouchableOpacity
                            style={styles.createAccountButton}
                            onPress={() => router.push('/register')}
                        >
                            <Text style={styles.createAccountText}>Create a Genuka Account</Text>
                        </TouchableOpacity>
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
        marginBottom: 48,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 48,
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
    },
    form: {
        width: '100%',
        marginBottom: 32,
    },
    forgotPasswordContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    forgotPasswordText: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
    },
    resetLink: {
        color: Colors.text,
        textDecorationLine: 'underline',
    },
    loginButton: {
        marginBottom: 20,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E5E7EB',
    },
    dividerText: {
        paddingHorizontal: 16,
        fontSize: 14,
        color: '#9CA3AF',
    },
    companyCodeButton: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 8,
        backgroundColor: 'transparent',
        alignItems: 'center',
    },
    companyCodeText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#9CA3AF',
    },
    footer: {
        alignItems: 'center',
        marginTop: 'auto',
    },
    footerText: {
        fontSize: 15,
        color: '#1F2937',
        textAlign: 'center',
        marginBottom: 16,
    },
    createAccountButton: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 12,
        backgroundColor: Colors.secondary,
        alignItems: 'center',
    },
    createAccountText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});
