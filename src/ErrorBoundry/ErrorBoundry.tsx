import React, { Component, ErrorInfo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import RNFS from 'react-native-fs';

// Path to store logs
const logFilePath = `${RNFS.DocumentDirectoryPath}/error_logs.txt`;

interface State {
    hasError: boolean;
    errorMessage: string;
}

export class ErrorBoundary extends Component<{ children: React.ReactNode }, State> {
    constructor(props: { children: React.ReactNode }) {
        super(props);
        this.state = { hasError: false, errorMessage: '' };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, errorMessage: error.message };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Caught Error:", error, errorInfo);
        this.logErrorToFile(error, errorInfo);
    }

    logErrorToFile = async (error: Error, errorInfo: ErrorInfo) => {
        const logMessage = `${new Date().toISOString()} - Error: ${error.message}\nStack: ${errorInfo.componentStack}\n\n`;
        try {
            await RNFS.appendFile(logFilePath, logMessage, 'utf8');
        } catch (fileError) {
            console.error("Failed to write error log:", fileError);
        }
    };

    retryApp = () => {
        this.setState({ hasError: false, errorMessage: '' });
    };

    render() {
        if (this.state.hasError) {
            return (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorTitle}>Something went wrong 😔</Text>
                    <Text style={styles.errorMessage}>{this.state.errorMessage}</Text>

                    <TouchableOpacity style={styles.button} onPress={this.retryApp}>
                        <Text style={styles.buttonText}>Try Again</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        return this.props.children;
    }
}

const styles = StyleSheet.create({
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8d7da',
        padding: 20,
    },
    errorTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#721c24',
        marginBottom: 10,
    },
    errorMessage: {
        fontSize: 16,
        color: '#721c24',
        textAlign: 'center',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#d32f2f',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default ErrorBoundary;
