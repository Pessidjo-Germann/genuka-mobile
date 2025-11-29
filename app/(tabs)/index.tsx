import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { HeaderNav, SpeedDialFAB } from '@/presentation/components';
import { useAuthStore } from '@/data/stores';

export default function HomeScreen() {
    const [refreshing, setRefreshing] = useState(false);
    const { user } = useAuthStore();

    const userName = user ? `${user.firstName} ${user.lastName}` : 'Pessidjo Germann';

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1500);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <HeaderNav userName={userName} />

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor="#F59E0B"
                        colors={['#F59E0B']}
                    />
                }
            >
                {/* Welcome Section */}
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeTitle}>Welcome, {userName}!</Text>
                    <Text style={styles.welcomeSubtitle}>We are happy to have you onboard ❤️</Text>
                </View>

                {/* Payments Card */}
                <View style={[styles.statCard, styles.paymentsCard]}>
                    <View style={styles.cardHeader}>
                        <View>
                            <Text style={styles.bigNumber}>0<Text style={styles.currency}>FCFA</Text></Text>
                            <Text style={styles.cardLabel}>Total Sales</Text>
                            <Text style={styles.percentage}>0.00%</Text>
                            <Text style={styles.period}>This week</Text>
                        </View>
                        <TouchableOpacity style={styles.cardLink}>
                            <Text style={styles.cardLinkText}>Payments</Text>
                            <Ionicons name="arrow-forward" size={16} color="#8B5CF6" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: '0%', backgroundColor: '#60A5FA' }]} />
                    </View>
                </View>

                {/* Orders Card */}
                <View style={[styles.statCard, styles.ordersCard]}>
                    <View style={styles.cardHeader}>
                        <View>
                            <Text style={styles.bigNumber}>0</Text>
                            <Text style={styles.cardLabel}>New orders</Text>
                            <Text style={styles.percentage}>0.00%</Text>
                            <Text style={styles.period}>This week</Text>
                        </View>
                        <TouchableOpacity style={styles.cardLink}>
                            <Text style={[styles.cardLinkText, { color: '#10B981' }]}>Orders</Text>
                            <Ionicons name="arrow-forward" size={16} color="#10B981" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: '0%', backgroundColor: '#60A5FA' }]} />
                    </View>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Speed Dial FAB */}
            <SpeedDialFAB />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    scrollView: {
        flex: 1,
    },
    welcomeSection: {
        padding: 24,
        paddingBottom: 16,
    },
    welcomeTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 8,
    },
    welcomeSubtitle: {
        fontSize: 15,
        color: '#6B7280',
        lineHeight: 22,
    },
    statCard: {
        marginHorizontal: 24,
        marginBottom: 20,
        padding: 20,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    paymentsCard: {
        backgroundColor: '#EDE9FE',
    },
    ordersCard: {
        backgroundColor: '#D1FAE5',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    bigNumber: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 8,
    },
    currency: {
        fontSize: 16,
        color: '#6B7280',
        fontWeight: '400',
    },
    cardLabel: {
        fontSize: 15,
        color: '#6B7280',
        marginBottom: 8,
    },
    percentage: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4,
    },
    period: {
        fontSize: 14,
        color: '#9CA3AF',
    },
    cardLink: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    cardLinkText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#8B5CF6',
        marginRight: 4,
    },
    progressBar: {
        height: 4,
        backgroundColor: '#E5E7EB',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 2,
    },
});
