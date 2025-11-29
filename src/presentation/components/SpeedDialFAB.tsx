import { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SpeedDialFAB() {
    const [isOpen, setIsOpen] = useState(false);
    const [animation] = useState(new Animated.Value(0));

    const toggleMenu = () => {
        const toValue = isOpen ? 0 : 1;

        Animated.spring(animation, {
            toValue,
            friction: 5,
            useNativeDriver: true,
        }).start();

        setIsOpen(!isOpen);
    };

    const rotation = animation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '45deg'],
    });

    const whatsappStyle = {
        transform: [
            { scale: animation },
            {
                translateY: animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -80],
                }),
            },
        ],
        opacity: animation,
    };

    const invoiceStyle = {
        transform: [
            { scale: animation },
            {
                translateY: animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -150],
                }),
            },
        ],
        opacity: animation,
    };

    const packageStyle = {
        transform: [
            { scale: animation },
            {
                translateY: animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -220],
                }),
            },
        ],
        opacity: animation,
    };

    return (
        <View style={styles.container}>
            {/* WhatsApp FAB */}
            <Animated.View style={[styles.subFabContainer, whatsappStyle]}>
                <Text style={styles.label}>WhatsApp</Text>
                <TouchableOpacity style={[styles.subFab, styles.whatsappFab]}>
                    <Ionicons name="logo-whatsapp" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </Animated.View>

            {/* Invoice FAB */}
            <Animated.View style={[styles.subFabContainer, invoiceStyle]}>
                <Text style={styles.label}>Invoice</Text>
                <TouchableOpacity style={[styles.subFab, styles.invoiceFab]}>
                    <Ionicons name="receipt-outline" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </Animated.View>

            {/* Package FAB */}
            <Animated.View style={[styles.subFabContainer, packageStyle]}>
                <Text style={styles.label}>Package</Text>
                <TouchableOpacity style={[styles.subFab, styles.packageFab]}>
                    <Ionicons name="cube-outline" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </Animated.View>

            {/* Main FAB */}
            <TouchableOpacity
                style={styles.mainFab}
                onPress={toggleMenu}
                activeOpacity={0.8}
            >
                <Animated.View style={{ transform: [{ rotate: rotation }] }}>
                    <Ionicons name="add" size={32} color="#FFFFFF" />
                </Animated.View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        right: 20,
        bottom: 90,
        alignItems: 'flex-end',
    },
    mainFab: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#F59E0B',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    subFabContainer: {
        position: 'absolute',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    subFab: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    whatsappFab: {
        backgroundColor: '#10B981',
    },
    invoiceFab: {
        backgroundColor: '#3B82F6',
    },
    packageFab: {
        backgroundColor: '#F59E0B',
    },
    label: {
        backgroundColor: '#1F2937',
        color: '#FFFFFF',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        fontSize: 13,
        fontWeight: '600',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
});
