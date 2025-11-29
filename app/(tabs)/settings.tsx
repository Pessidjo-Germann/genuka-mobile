import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { HeaderNav, SpeedDialFAB } from '@/presentation/components';

export default function SettingsScreen() {
    const router = useRouter();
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
                    <Text style={styles.pageTitle}>Settings</Text>
                    <Text style={styles.pageSubtitle}>Things are getting serious 😀</Text>
                </View>

                {/* General Section */}
                <Text style={styles.sectionTitle}>General</Text>

                {/* Products Card */}
                <TouchableOpacity
                    style={styles.menuCard}
                    onPress={() => router.push('/customers')}
                >
                    <View style={[styles.iconContainer, styles.iconProducts]}>
                        <Ionicons name="cube-outline" size={24} color="#1F2937" />
                    </View>
                    <View style={styles.menuContent}>
                        <Text style={styles.menuTitle}>Products</Text>
                        <Text style={styles.menuDescription}>Here you can manage your products</Text>
                    </View>
                </TouchableOpacity>

                {/* Customers Card */}
                <TouchableOpacity
                    style={styles.menuCard}
                    onPress={() => router.push('/customers')}
                >
                    <View style={[styles.iconContainer, styles.iconCustomers]}>
                        <Ionicons name="person-outline" size={24} color="#1F2937" />
                    </View>
                    <View style={styles.menuContent}>
                        <Text style={styles.menuTitle}>Customers</Text>
                        <Text style={styles.menuDescription}>Here you can manage your customers</Text>
                    </View>
                </TouchableOpacity>

                {/* Collections Card */}
                <TouchableOpacity
                    style={styles.menuCard}
                    onPress={() => router.push('/collections')}
                >
                    <View style={[styles.iconContainer, styles.iconCollections]}>
                        <Ionicons name="albums-outline" size={24} color="#1F2937" />
                    </View>
                    <View style={styles.menuContent}>
                        <Text style={styles.menuTitle}>Collections</Text>
                        <Text style={styles.menuDescription}>Here you can manage your collections</Text>
                    </View>
                </TouchableOpacity>

                {/* Orders Card */}
                <TouchableOpacity style={styles.menuCard}>
                    <View style={[styles.iconContainer, styles.iconOrders]}>
                        <Ionicons name="cube-outline" size={24} color="#1F2937" />
                    </View>
                    <View style={styles.menuContent}>
                        <Text style={styles.menuTitle}>Orders</Text>
                        <Text style={styles.menuDescription}>Here you can manage your orders</Text>
                    </View>
                </TouchableOpacity>

                {/* Deliveries Card */}
                <TouchableOpacity style={styles.menuCard}>
                    <View style={[styles.iconContainer, styles.iconDeliveries]}>
                        <Ionicons name="bicycle-outline" size={24} color="#1F2937" />
                    </View>
                    <View style={styles.menuContent}>
                        <Text style={styles.menuTitle}>Deliveries</Text>
                        <Text style={styles.menuDescription}>Here you can manage your deliveries</Text>
                    </View>
                </TouchableOpacity>

                {/* Language Selector */}
                <TouchableOpacity style={styles.languageSelector}>
                    <Text style={styles.languageFlag}>🇬🇧</Text>
                    <Text style={styles.languageText}>EN</Text>
                    <Ionicons name="chevron-down" size={16} color="#6B7280" />
                </TouchableOpacity>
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
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1F2937',
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    menuCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 24,
        marginBottom: 12,
        padding: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    iconProducts: {
        backgroundColor: '#F3F4F6',
    },
    iconCustomers: {
        backgroundColor: '#F3F4F6',
    },
    iconCollections: {
        backgroundColor: '#F3F4F6',
    },
    iconOrders: {
        backgroundColor: '#F3F4F6',
    },
    iconDeliveries: {
        backgroundColor: '#F3F4F6',
    },
    menuContent: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4,
    },
    menuDescription: {
        fontSize: 14,
        color: '#9CA3AF',
        lineHeight: 20,
    },
    languageSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginHorizontal: 24,
        marginTop: 24,
        marginBottom: 100,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    languageFlag: {
        fontSize: 20,
        marginRight: 8,
    },
    languageText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        flex: 1,
    },
});
