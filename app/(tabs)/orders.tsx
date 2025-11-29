import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { HeaderNav, SpeedDialFAB } from '@/presentation/components';

export default function OrdersScreen() {
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1500);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <HeaderNav userName="Pessidjo Germann" />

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
                {/* Title Section */}
                <View style={styles.titleSection}>
                    <Text style={styles.pageTitle}>Orders</Text>
                    <Text style={styles.pageSubtitle}>
                        Here you search, filter and manage your orders.
                    </Text>
                </View>

                {/* Sales Preview Section */}
                <View style={styles.salesPreviewContainer}>
                    <Text style={styles.sectionTitle}>Sales preview</Text>

                    <View style={styles.filterRow}>
                        <TouchableOpacity style={styles.periodSelector}>
                            <Text style={styles.periodText}>This week</Text>
                            <Ionicons name="chevron-down" size={20} color="#1F2937" />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.hideButton}>
                            <Text style={styles.hideButtonText}>Hide</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Products Sold Card */}
                    <View style={[styles.statCard, styles.productsSoldCard]}>
                        <Text style={styles.bigNumber}>0</Text>
                        <Text style={styles.cardLabel}>Products sold</Text>
                        <Text style={styles.percentage}>0.00%</Text>
                        <Text style={styles.period}>This week</Text>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: '0%', backgroundColor: '#60A5FA' }]} />
                        </View>
                    </View>

                    {/* Total Sales Card */}
                    <View style={[styles.statCard, styles.totalSalesCard]}>
                        <Text style={styles.bigNumber}>0<Text style={styles.currency}>FCFA</Text></Text>
                        <Text style={styles.cardLabel}>Total sales</Text>
                        <Text style={styles.percentage}>0.00%</Text>
                        <Text style={styles.period}>This week</Text>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: '0%', backgroundColor: '#60A5FA' }]} />
                        </View>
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
    titleSection: {
        padding: 24,
        paddingBottom: 16,
    },
    pageTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 8,
    },
    pageSubtitle: {
        fontSize: 15,
        color: '#9CA3AF',
        lineHeight: 22,
    },
    salesPreviewContainer: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 24,
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 16,
    },
    filterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
    },
    periodSelector: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    periodText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1F2937',
    },
    hideButton: {
        backgroundColor: '#F3F4F6',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
    },
    hideButtonText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#6B7280',
    },
    statCard: {
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
    },
    productsSoldCard: {
        backgroundColor: '#D1FAE5',
    },
    totalSalesCard: {
        backgroundColor: '#DBEAFE',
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
        marginBottom: 12,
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
