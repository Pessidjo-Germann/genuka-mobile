import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { HeaderNav, SpeedDialFAB } from '@/presentation/components';
import { Colors } from '@/shared/constants';

export default function CollectionsScreen() {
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
                    <Text style={styles.pageTitle}>Collections</Text>
                </View>

                {/* Create Collection Button */}
                <TouchableOpacity style={styles.createButton}>
                    <Ionicons name="create-outline" size={20} color="#FFFFFF" style={styles.buttonIcon} />
                    <Text style={styles.createButtonText}>Create collection</Text>
                </TouchableOpacity>

                {/* Sort Button */}
                <View style={styles.sortContainer}>
                    <TouchableOpacity style={styles.sortButton}>
                        <Ionicons name="swap-vertical" size={24} color={Colors.primary} />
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

                {/* Empty State */}
                <View style={styles.emptyState}>
                    <View style={styles.illustrationContainer}>
                        <Ionicons name="albums-outline" size={80} color="#D1D5DB" />
                    </View>
                    <Text style={styles.emptyStateTitle}>No collections yet</Text>
                    <Text style={styles.emptyStateMessage}>
                        Create your first collection to organize your products
                    </Text>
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
    },
    createButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.primary,
        marginHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 12,
        marginBottom: 20,
    },
    buttonIcon: {
        marginRight: 8,
    },
    createButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    sortContainer: {
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    sortButton: {
        width: 56,
        height: 56,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.primary,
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
        marginBottom: 40,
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
    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
        paddingHorizontal: 24,
    },
    illustrationContainer: {
        marginBottom: 24,
        opacity: 0.5,
    },
    emptyStateTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptyStateMessage: {
        fontSize: 15,
        color: '#9CA3AF',
        textAlign: 'center',
        lineHeight: 22,
    },
});
