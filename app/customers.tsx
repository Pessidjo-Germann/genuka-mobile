import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { HeaderNav, SpeedDialFAB } from '@/presentation/components';
import { Colors } from '@/shared/constants';

export default function CustomersScreen() {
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
            {/* Back Button */}
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
            >
                <Ionicons name="arrow-back" size={24} color="#1F2937" />
            </TouchableOpacity>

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
                    <Text style={styles.pageTitle}>Customers</Text>
                    <Text style={styles.pageSubtitle}>
                        Those people who make your business grow every day ❤️
                    </Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.createButton}>
                        <Ionicons name="create-outline" size={20} color="#FFFFFF" style={styles.buttonIcon} />
                        <Text style={styles.createButtonText}>Create customer</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.moreOptionsButton}>
                        <Ionicons name="ellipsis-vertical" size={20} color="#FFFFFF" style={styles.buttonIcon} />
                        <Text style={styles.moreOptionsText}>More options</Text>
                    </TouchableOpacity>
                </View>

                {/* Filter and Sort Row */}
                <View style={styles.filterRow}>
                    <TouchableOpacity style={styles.filterButton}>
                        <Ionicons name="funnel-outline" size={20} color={Colors.primary} />
                        <Text style={styles.filterText}>Filter</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.sortButton}>
                        <Ionicons name="swap-vertical" size={24} color="#6B7280" />
                    </TouchableOpacity>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Type something here..."
                        placeholderTextColor="#9CA3AF"
                    />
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
    backButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        zIndex: 10,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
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
    actionButtons: {
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    createButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    buttonIcon: {
        marginRight: 8,
    },
    createButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    moreOptionsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#3B82F6',
        paddingVertical: 16,
        borderRadius: 12,
    },
    moreOptionsText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    filterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        gap: 12,
        marginBottom: 20,
    },
    filterButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: Colors.primary,
        gap: 8,
    },
    filterText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1F2937',
    },
    sortButton: {
        width: 56,
        height: 56,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 24,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 24,
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#1F2937',
        padding: 0,
    },
});
