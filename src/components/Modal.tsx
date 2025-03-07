import React from "react";
import { Modal, TouchableOpacity, StyleSheet, View } from "react-native";
import { ThemedView } from "./ThemedView";
import Entypo from "react-native-vector-icons/Entypo";

interface ModalProps {
    visible: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const CustomModal: React.FC<ModalProps> = ({ visible, onClose, children }) => {
    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
        >
            <View
                style={styles.overlay}>
                <ThemedView style={[styles.modalContent]}>
                    <TouchableOpacity style={{ position: "absolute", right: 0, padding: 10, zIndex: 100 }} onPress={onClose}>
                        <Entypo name="cross" size={24} color="red" />
                    </TouchableOpacity>
                    {children}
                </ThemedView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)", // Low brightness effect
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "85%",
        height: "100%",
        maxHeight: "70%",
        borderRadius: 10,
        shadowRadius: 4,
    },
});

export default CustomModal;
