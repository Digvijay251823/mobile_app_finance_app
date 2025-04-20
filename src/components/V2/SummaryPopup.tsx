import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList, StyleSheet, Dimensions } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { AssetType } from '../../store/actions/CompoundThunk';
import { ThemedText } from '../ThemedText';

const screenWidth = Dimensions.get('window').width;

interface Asset {
    id: string;
    name: string;
    profit: string;
    investedAmount: string;
    iconName: string;
}

interface ProfitLossModalProps {
    visible: boolean;
    onClose: () => void;
    totalProfit: string;
    totalLoss: string;
    assets: AssetType[];
}

const ProfitLossModal: React.FC<ProfitLossModalProps> = ({
    visible,
    onClose,
    totalProfit,
    totalLoss,
    assets,
}) => {
    const [isvisible, setVisible] = useState(visible ? visible : false)
    return (
        <Modal transparent visible={isvisible} animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <ThemedText style={{ fontWeight: "bold", textAlign: "center", paddingVertical: 5 }}>
                        Previous Investment
                    </ThemedText>

                    <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                            <AntDesign name="arrowup" size={24} color="#F58024" style={{ backgroundColor: "white", borderRadius: 40, padding: 10 }} />
                            <View>
                                <Text style={[styles.headerText, { fontSize: 15 }]}>Total Profit:</Text>
                                <Text style={styles.headerText}>₹ {Number(totalProfit)?.toFixed(2)}</Text>
                            </View>
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                            <AntDesign name="arrowdown" size={24} color="red" style={{ backgroundColor: "white", borderRadius: 40, padding: 10 }} />
                            <View>
                                <Text style={[styles.headerText, { fontSize: 15 }]}>Total Loss:</Text>
                                <Text style={styles.headerText}>₹ {Number(totalLoss)?.toFixed(2)}</Text>
                            </View>
                        </View>
                    </View>

                    <FlatList
                        data={assets}
                        keyExtractor={(item) => item?.id?.toString?.() ?? `${Math.random()}`}
                        contentContainerStyle={styles.assetList}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => (
                            <View style={styles.assetItem}>
                                <View style={styles.assetTextContainer}>
                                    <Text style={styles.assetName}>{index + 1}. {item?.assetType ?? 'Unknown'}</Text>
                                    <Text style={styles.assetDetails}>Profit: ₹ {Number(item?.profit)?.toFixed(2)}</Text>
                                    <Text style={styles.assetDetails}>Invested: ₹ {Number(item?.amountInvested)?.toFixed(2)}</Text>
                                </View>
                            </View>
                        )}
                    />
                </View>

                <TouchableOpacity onPress={() => { onClose?.(); setVisible(false); }} style={styles.closeButton}>
                    <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
            </View>
        </Modal>

    );
};

export default ProfitLossModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
        paddingTop: 20,
    },
    modalContainer: {
        width: screenWidth * 0.9,
        maxHeight: '70%',
        backgroundColor: '#F58024',
        borderRadius: 20,
        padding: 16,
        elevation: 10,
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,
    },
    headerText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    assetList: {
        paddingVertical: 8,
    },
    assetItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 12,
        padding: 10,
        marginVertical: 6,
    },
    assetTextContainer: {
        flex: 1,
    },
    assetName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#222',
        marginBottom: 2,
    },
    assetDetails: {
        fontSize: 14,
        color: '#666',
    },
    closeButton: {
        marginTop: 12,
        backgroundColor: '#F58024',
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 12,
    },
    closeButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
