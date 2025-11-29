import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/shared/constants';

interface HeaderNavProps {
    userName?: string;
    onGiftPress?: () => void;
    onAvatarPress?: () => void;
}

export default function HeaderNav({ userName = 'User', onGiftPress, onAvatarPress }: HeaderNavProps) {
    // Extraire les initiales du nom
    const getInitials = (name: string): string => {
        const names = name.trim().split(' ');
        if (names.length >= 2) {
            return `${names[0][0]}${names[1][0]}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    return (
        <View style={styles.container}>
            {/* Logo et Version */}
            <View style={styles.logoSection}>
                <View style={styles.logoBox}>
                    <Text style={styles.logoLetter}>G</Text>
                </View>
                <View style={styles.brandInfo}>
                    <Text style={styles.brandName}>Genuka</Text>
                    <Text style={styles.version}>Version 2.2.77</Text>
                </View>
            </View>

            {/* Actions à droite */}
            <View style={styles.actionsSection}>
                {/* Icône Cadeau */}
                <TouchableOpacity
                    style={[styles.iconButton, styles.giftButton]}
                    onPress={onGiftPress}
                >
                    <Ionicons name="gift-outline" size={24} color="#D97706" />
                </TouchableOpacity>

                {/* Avatar Utilisateur */}
                <TouchableOpacity
                    style={styles.avatar}
                    onPress={onAvatarPress}
                >
                    <Text style={styles.avatarText}>{getInitials(userName)}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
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
    brandInfo: {
        justifyContent: 'center',
    },
    brandName: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 2,
    },
    version: {
        fontSize: 14,
        color: '#3B82F6',
        fontWeight: '500',
    },
    actionsSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    giftButton: {
        backgroundColor: '#FEF3C7',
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
});
