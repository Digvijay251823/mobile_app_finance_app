import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedView } from '../../components/ThemedView';
import { useDefaultStyles } from '../../hooks/useDefaultStyles';
import Feather from "react-native-vector-icons/Feather"
import { useSelector } from 'react-redux';
import { RootState } from '../../store/rootReducer';
import { AssetType } from '../../store/actions/CompoundThunk';
import { MainStackNavigationProp } from '../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { ThemedText } from '../../components/ThemedText';
import Ionicons from "react-native-vector-icons/Ionicons"
import { useThemeColor } from '../../hooks/useThemeColor';

const lessons = [
    { name: 'Alphabet', balance: 23000 },
    { name: 'Food', balance: 23000 },
    { name: 'Home', balance: 23000 },
    { name: 'Travel', balance: 23000 },
];

export default function DuolingoTable() {
    const defaultStyles = useDefaultStyles();
    const navigation = useNavigation<MainStackNavigationProp>();
    const textColor = useThemeColor({ dark: "white", light: "black" }, "text")
    const [unLocked, setUnLocked] = useState<AssetType[]>([]);
    const [locked, setLocked] = useState<AssetType[]>([]);
    const assets = useSelector((state: RootState) => state?.assets?.assets);

    useEffect(() => {
        if (assets?.length) {
            setUnLocked(
                assets.map((item) => {
                    if (item?.assetType === "BOND" || item?.assetType === "FD") {
                        return { ...item, balance: item.transactionHistory[0].currentAmount, profit: item.transactionHistory[0].profit }
                    } else {
                        return item
                    }
                }
                )
            );

            setLocked(
                assets.filter(
                    (item) => item?.assetType === "BOND" || item?.assetType === "FD"
                )
            );
        }
    }, [assets]);

    const totalValue = assets
        .filter(asset => asset.balance > 0)
        .reduce((sum, asset) => sum + asset.balance, 0);

    return (

        <ThemedView style={{ flex: 1, width: "100%", alignItems: "center", justifyContent: "center" }}>
            <View style={{ marginTop: "auto", alignItems: 'center' }}>
                <Ionicons name="flame" size={100} color={"#F58024"} />
                <Text style={{
                    fontSize: 28,
                    fontWeight: "bold",
                    color: "#F58024",
                    marginBottom: 20,
                    textAlign: "center",

                }}>Performance Of Your Assets</Text>
            </View>
            <ThemedView style={[defaultStyles?.defaultBox, { borderBottomWidth: 2, borderLeftWidth: 2, borderRightWidth: 2, borderTopWidth: 2, borderRadius: 30, width: "80%", marginVertical: "auto" }]}>
                <View style={[styles.header, { borderColor: defaultStyles?.defaultBox?.borderColor }]}>
                    <ThemedText style={[styles.headerText]}>Total Value</ThemedText>
                    <Text style={{ borderWidth: 1, width: 0.5, borderColor: defaultStyles?.defaultBox?.borderColor }}></Text>
                    <ThemedText style={[styles.headerText, { paddingLeft: 60 }]}> {Number(totalValue)?.toFixed(1)}</ThemedText>
                </View>
                <View style={[styles.header, { borderColor: defaultStyles?.defaultBox?.borderColor }]}>
                    <ThemedText style={styles.headerText}>Asset</ThemedText>
                    <Text style={{ borderWidth: 1, width: 0.5, borderColor: defaultStyles?.defaultBox?.borderColor }}></Text>
                    <ThemedText style={styles.headerText}> Status</ThemedText>
                </View>
                <ScrollView style={{ height: 300 }} showsVerticalScrollIndicator>
                    <View style={[{ borderColor: defaultStyles?.defaultBox?.borderColor, borderBottomWidth: 2, paddingVertical: 10 }]}>
                        <ThemedText style={[styles.headerText, { textAlign: "center", gap: 20, }]}><Feather name="unlock" size={18} />UnLocked Funds</ThemedText>
                    </View>
                    {unLocked.map((asset, index) => (
                        <View key={index} style={[styles.header, { borderColor: defaultStyles?.defaultBox?.borderColor, paddingVertical: 5 }]}>
                            <View style={styles.cellWrapper}>
                                <ThemedText style={[styles.cell, { textAlign: "center", fontWeight: "bold" }]}>{asset.assetType}</ThemedText>
                            </View>
                            <View style={[styles.verticalDivider, { backgroundColor: defaultStyles?.defaultBox?.borderColor }]} />
                            <View style={styles.cellWrapper}>
                                <ThemedText style={[styles.cell, { textAlign: "center", fontWeight: "bold" }]}>{Number(asset.balance)?.toFixed(1)}</ThemedText>
                                <ThemedText style={[styles.cell, { fontSize: 10, textAlign: "center", fontWeight: "bold" }]}>profit - {Number(asset.profit)?.toFixed(2)}</ThemedText>
                            </View>
                        </View>
                    ))}

                    <View style={[{ backgroundColor: "none ", borderBottomWidth: 0, paddingVertical: 10 }]}>
                        <ThemedText style={[styles.headerText, { textAlign: "center", gap: 20 }]}><Feather name="lock" size={18} />Locked Funds</ThemedText>
                    </View>
                    {locked.map((asset, assetIndex) =>
                        asset.transactionHistory?.map((txn, txnIndex) => (
                            <View key={`${assetIndex}-${txnIndex}`} style={[styles.header, {
                                borderColor: defaultStyles?.defaultBox?.borderColor,
                                borderBottomWidth: 0,
                                borderTopWidth: txnIndex === 0 ? 2 : 0,
                                paddingVertical: 5
                            }]}>
                                <View style={styles.cellWrapper}>
                                    <ThemedText style={[styles.cell, { textAlign: "center", fontWeight: "bold" }]}>
                                        {`${asset.assetType} ${txn.period} month`}
                                    </ThemedText>
                                </View>
                                <View style={[styles.verticalDivider, { backgroundColor: defaultStyles?.defaultBox?.borderColor }]} />
                                <View style={styles.cellWrapper}>
                                    <ThemedText style={[styles.cell, { textAlign: "center", fontWeight: "bold" }]}>
                                        {Number(txn.amount).toFixed(1)}
                                    </ThemedText>
                                </View>
                            </View>
                        ))
                    )}
                </ScrollView>
            </ThemedView>

            <TouchableOpacity onPress={() => {
                navigation.navigate("MainTabs", { screen: "Profile" });

            }} style={[defaultStyles?.defaultBox, { margin: 20, width: "85%", backgroundColor: "#F58024", padding: 10, borderRadius: 15, marginTop: "auto" }]}><ThemedText style={{ fontWeight: "bold", textAlign: "center" }}>Continue</ThemedText></TouchableOpacity>
        </ThemedView>

    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f0f4ff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderBottomWidth: 2,
        borderColor: 'rgb(55 65 81)',
    },
    headerText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 12,
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    cell: {
        fontSize: 16,
    },
    emoji: {
        fontSize: 18,
    },
    // row: {
    //     flexDirection: 'row',
    //     alignItems: 'center',
    //     paddingVertical: 10,
    //     paddingHorizontal: 15,
    // },

    cellWrapper: {
        flex: 1,
        justifyContent: 'center',
    },

    verticalDivider: {
        width: 2,
        height: '100%',
        paddingVertical: 15
    },

});
