import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/shared/constants';

export default function POSScreen() {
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
            {/* Simple Header */}
            <View style={styles.header}>
                <View style={styles.logoSection}>
                    <View style={styles.logoBox}>
                        <Text style={styles.logoLetter}>G</Text>
                    </View>
                    <Text style={styles.brandName}>Genuka</Text>
                </View>

                <TouchableOpacity style={styles.avatar}>
                    <Text style={styles.avatarText}>DA</Text>
                </TouchableOpacity>
            </View>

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
                {/* Return to Dashboard Button */}
                <TouchableOpacity
                    style={styles.returnButton}
                    onPress={() => router.push('/(tabs)')}
                >
                    <Ionicons name="arrow-back" size={24} color="#1F2937" />
                    <Text style={styles.returnText}>Return to Dashboard</Text>
                </TouchableOpacity>

                {/* Shop Icon */}
                <Ionicons name="storefront-outline" size={40} color="#1F2937" style={styles.shopIcon} />

                {/* Orders List Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Orders list</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>See all</Text>
                    </TouchableOpacity>
                </View>

                {/* Products/Services Title */}
                <Text style={styles.productsTitle}>Products/Services</Text>

                {/* Category Card */}
                <View style={styles.categoryCard}>
                    <TouchableOpacity>
                        <Ionicons name="chevron-back" size={24} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View style={styles.categoryContent}>
                        <Text style={styles.categoryMainText}>Tous les produits</Text>
                        <Text style={styles.categorySubText}>Articles</Text>
                    </View>

                    <TouchableOpacity>
                        <Ionicons name="chevron-forward" size={24} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>

                {/* Scan Barcode Button */}
                <TouchableOpacity style={styles.scanButton}>
                    <Text style={styles.scanButtonText}>Scan a barcode</Text>
                </TouchableOpacity>

                {/* Search Bar and View Toggles */}
                <View style={styles.searchRow}>
                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search for a product"
                            placeholderTextColor="#9CA3AF"
                        />
                        <TouchableOpacity style={styles.qrButton}>
                            <Ionicons name="qr-code-outline" size={24} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={[styles.viewButton, styles.viewButtonActive]}>
                        <Ionicons name="list" size={24} color="#FFFFFF" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.viewButton}>
                        <Ionicons name="grid" size={24} color="#6B7280" />
                    </TouchableOpacity>
                </View>

                <View style={{ height: 24 }} />
            </ScrollView>

            {/* See the Cart Button */}
            <View style={styles.cartButtonContainer}>
                <TouchableOpacity style={styles.cartButton}>
                    <Text style={styles.cartButtonText}>See the cart</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    logoSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoBox: {
        width: 56,
        height: 56,
        backgroundColor: Colors.primary,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    logoLetter: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 28,
    },
    brandName: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1F2937',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#A7F3D0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#059669',
    },
    scrollView: {
        flex: 1,
    },
    returnButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 24,
        marginTop: 24,
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        gap: 12,
    },
    returnText: {
        fontSize: 18,
        fontWeight: '500',
        color: '#1F2937',
    },
    shopIcon: {
        marginLeft: 24,
        marginTop: 24,
        marginBottom: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#6B7280',
    },
    seeAllText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#6B7280',
    },
    productsTitle: {
        fontSize: 26,
        fontWeight: '600',
        color: '#6B7280',
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    categoryCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 24,
        padding: 20,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: Colors.primary,
        marginBottom: 20,
    },
    categoryContent: {
        flex: 1,
        alignItems: 'center',
    },
    categoryMainText: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.primary,
        marginBottom: 4,
    },
    categorySubText: {
        fontSize: 16,
        color: '#6B7280',
    },
    scanButton: {
        backgroundColor: Colors.primary,
        marginHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
    },
    scanButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        gap: 12,
        marginBottom: 24,
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#1F2937',
        padding: 0,
    },
    qrButton: {
        marginLeft: 8,
    },
    viewButton: {
        width: 56,
        height: 56,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    viewButtonActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    cartButtonContainer: {
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    cartButton: {
        backgroundColor: '#D1D5DB',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    cartButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6B7280',
    },
});
