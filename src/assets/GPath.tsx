import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '../components/ThemedText';
import { G } from 'react-native-svg';

interface PopupProps {
    position: 'above' | 'below'; // position of the popup relative to the element
    children: React.ReactNode;
}

const Popup: React.FC<PopupProps> = ({ position, children }) => {
    return (
        <View
            style={[
                styles.popupContainer,
                position === 'above' ? styles.popupAbove : styles.popupBelow,
            ]}
        >
            <View style={styles.popup}>
                <Text>{children}</Text>
            </View>
        </View>
    );
};

interface GWithPopupProps {
    children: React.ReactNode;
    position: 'above' | 'below'; // position of the popup relative to the element
}

const GWithPopup: React.FC<GWithPopupProps> = ({ children, position }) => {
    const [showPopup, setShowPopup] = useState(false);
    const [popupPosition, setPopupPosition] = useState<any>(null);

    const handlePressIn = (e: any) => {
        setShowPopup(true);
        const layout = e.nativeEvent.layout; // Get the layout of the <G> element
        setPopupPosition({
            x: layout.x,
            y: layout.y,
            width: layout.width,
            height: layout.height,
        });
    };

    const handlePressOut = () => {
        setShowPopup(false);
    };

    return (
        <View>
            <G
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.gContainer}
                onLayout={(e) => handlePressIn(e)}
            >
                {children} {/* Render the passed G element */}
            </G>

            {showPopup && popupPosition && (
                <Popup position={position}>
                    {/* You can pass dynamic content here */}
                    <ThemedText>Popup content</ThemedText>
                </Popup>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    gContainer: {
        position: 'relative',
    },
    popupContainer: {
        position: 'absolute',
        zIndex: 10,
        padding: 5,
    },
    popupAbove: {
        bottom: '100%', // Align above the element
        left: '50%',
        transform: [{ translateX: -50 }],
    },
    popupBelow: {
        top: '100%', // Align below the element
        left: '50%',
        transform: [{ translateX: -50 }],
    },
    popup: {
        backgroundColor: '#333',
        padding: 10,
        borderRadius: 5,
        color: '#fff',
    },
});

export default GWithPopup;
