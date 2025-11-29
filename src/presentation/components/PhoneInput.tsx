import { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, Modal, FlatList, ViewStyle } from 'react-native';
import { Colors } from '@/shared/constants';

interface Country {
    code: string;
    flag: string;
    name: string;
}

const COUNTRIES: Country[] = [
    { code: '+237', flag: '🇨🇲', name: 'Cameroon' },
    { code: '+234', flag: '🇳🇬', name: 'Nigeria' },
    { code: '+27', flag: '🇿🇦', name: 'South Africa' },
    { code: '+225', flag: '🇨🇮', name: "Côte d'Ivoire" },
    { code: '+221', flag: '🇸🇳', name: 'Senegal' },
];

interface PhoneInputProps {
    label?: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    countryCode?: string;
    onChangeCountryCode: (code: string) => void;
    required?: boolean;
    error?: string;
    style?: ViewStyle;
}

export default function PhoneInput({
    label,
    value,
    onChangeText,
    placeholder = '',
    countryCode = '+237',
    onChangeCountryCode,
    required,
    error,
    style
}: PhoneInputProps) {
    const [modalVisible, setModalVisible] = useState(false);

    const selectedCountry = COUNTRIES.find(c => c.code === countryCode) || COUNTRIES[0];

    const handleSelectCountry = (country: Country) => {
        onChangeCountryCode(country.code);
        setModalVisible(false);
    };

    return (
        <View style={[styles.container, style]}>
            {label && (
                <Text style={styles.label}>
                    {label}
                    {required && <Text style={styles.required}>*</Text>}
                </Text>
            )}

            <View style={[styles.inputContainer, error && styles.inputError]}>
                <TouchableOpacity
                    style={styles.countrySelector}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.flag}>{selectedCountry.flag}</Text>
                    <Text style={styles.arrow}>▼</Text>
                </TouchableOpacity>

                <Text style={styles.countryCode}>{countryCode}</Text>

                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#A0A0A0"
                    keyboardType="phone-pad"
                />
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setModalVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Select Country</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={styles.closeButton}>✕</Text>
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={COUNTRIES}
                            keyExtractor={(item) => item.code}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.countryItem}
                                    onPress={() => handleSelectCountry(item)}
                                >
                                    <Text style={styles.countryFlag}>{item.flag}</Text>
                                    <Text style={styles.countryName}>{item.name}</Text>
                                    <Text style={styles.countryCodeText}>{item.code}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        width: '100%',
    },
    label: {
        fontSize: 15,
        fontWeight: '400',
        color: '#6B7280',
        marginBottom: 8,
    },
    required: {
        color: '#EF4444',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    inputError: {
        borderColor: Colors.error,
    },
    countrySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 8,
        borderRightWidth: 1,
        borderRightColor: '#E5E7EB',
    },
    flag: {
        fontSize: 24,
        marginRight: 4,
    },
    arrow: {
        fontSize: 10,
        color: '#6B7280',
    },
    countryCode: {
        fontSize: 16,
        color: Colors.text,
        marginLeft: 12,
        marginRight: 8,
        fontWeight: '500',
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
        padding: 0,
    },
    errorText: {
        color: Colors.error,
        fontSize: 12,
        marginTop: 4,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '70%',
        paddingBottom: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
    },
    closeButton: {
        fontSize: 24,
        color: '#6B7280',
    },
    countryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    countryFlag: {
        fontSize: 28,
        marginRight: 12,
    },
    countryName: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
    },
    countryCodeText: {
        fontSize: 16,
        color: '#6B7280',
    },
});
