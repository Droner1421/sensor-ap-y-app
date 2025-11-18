import React, { useEffect } from 'react';
import { View, Text, Dimensions, ScrollView, RefreshControl, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useSensorData } from '../hooks/useSensorData';
import { useNavigation } from '@react-navigation/native';

export const GraficosGenerales = () => {

    const { isLoading, data, today, yesterday, beforeYesterday, loadData } = useSensorData();
    const navigation = useNavigation();

    useEffect(() => {
        if (!data || !today) loadData();
    }, []);

    const chartConfig = {
        backgroundColor: "white",
        backgroundGradientFrom: "#FF6B6B",
        backgroundGradientTo: "#E63946",
        decimalPlaces: 2,
        color: (opacity = 1) => `rgba(255,255,255,${opacity})`,
        labelColor: (opacity = 1) => `rgba(255,255,255,${opacity})`,
        style:{
            borderRadius: 20,
        },
        propsForDots: {
            r: "6",
            strokeWidth: "2",
            stroke: "white"
        }
    }

    const height = Dimensions.get("window").height;
    const width = Dimensions.get("window").width;

    if (isLoading) return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator color="#FF6B6B" size={80}/>
        </View>
    );

    return(
        <View style={{ flex: 1 }}>
       
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}
                >
                    <Text style={styles.backBtnText}>← </Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Gráficos</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingBottom: 20
                }}
                refreshControl={
                    <RefreshControl 
                        onRefresh={ loadData } 
                        refreshing={ isLoading }
                        tintColor="#FF6B6B"
                    />
                }
                showsVerticalScrollIndicator={false}
            >
           
                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <Text style={styles.statLabel}>Total Registros</Text>
                        <Text style={styles.statValue}>{ ( !isLoading ) && data.numberRegisters }</Text>
                    </View>
                </View>

           
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}> Hoy</Text>
                    </View>
                    <View style={styles.tempContainer}>
                        <View style={styles.tempCard}>
                            <Text style={styles.tempLabel}> Máx</Text>
                            <Text style={styles.tempValue}>{ (!isLoading) && today?.max?.toFixed(1) }°C</Text>
                        </View>
                        <View style={[styles.tempCard, { borderLeftWidth: 1, borderLeftColor: '#f0f0f0' }]}>
                            <Text style={styles.tempLabel}> Mín</Text>
                            <Text style={styles.tempValue}>{ (!isLoading) && today?.min?.toFixed(1) }°C</Text>
                        </View>
                    </View>
                    { today?.values?.length > 0 && today?.labels?.length > 0 && (
                      <View style={styles.chartWrapper}>
                        <LineChart
                            data={{
                                labels: today.labels,
                                datasets: [{ data: today.values }]
                            }}
                            width={width * 0.9}
                            height={height * 0.3}
                            chartConfig={chartConfig}
                            style={{ borderRadius: 20, marginVertical: 10 }}
                            bezier
                        />
                      </View>
                    )}
                </View>

              
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}> Ayer</Text>
                    </View>
                    <View style={styles.tempContainer}>
                        <View style={styles.tempCard}>
                            <Text style={styles.tempLabel}> Máx</Text>
                            <Text style={styles.tempValue}>{ (!isLoading) && yesterday?.max?.toFixed(1) }°C</Text>
                        </View>
                        <View style={[styles.tempCard, { borderLeftWidth: 1, borderLeftColor: '#f0f0f0' }]}>
                            <Text style={styles.tempLabel}> Mín</Text>
                            <Text style={styles.tempValue}>{ (!isLoading) && yesterday?.min?.toFixed(1) }°C</Text>
                        </View>
                    </View>
                    { yesterday?.values?.length > 0 && yesterday?.labels?.length > 0 && (
                      <View style={styles.chartWrapper}>
                        <LineChart
                            data={{
                                labels: yesterday.labels,
                                datasets: [{ data: yesterday.values }]
                            }}
                            width={width * 0.9}
                            height={height * 0.3}
                            chartConfig={chartConfig}
                            style={{ borderRadius: 20, marginVertical: 10 }}
                            bezier
                        />
                      </View>
                    )}
                </View>

               
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}> Anteayer</Text>
                    </View>
                    <View style={styles.tempContainer}>
                        <View style={styles.tempCard}>
                            <Text style={styles.tempLabel}> Máx</Text>
                            <Text style={styles.tempValue}>{ (!isLoading) && beforeYesterday?.max?.toFixed(1) }°C</Text>
                        </View>
                        <View style={[styles.tempCard, { borderLeftWidth: 1, borderLeftColor: '#f0f0f0' }]}>
                            <Text style={styles.tempLabel}>❄️ Mín</Text>
                            <Text style={styles.tempValue}>{ (!isLoading) && beforeYesterday?.min?.toFixed(1) }°C</Text>
                        </View>
                    </View>
                    { beforeYesterday?.values?.length > 0 && beforeYesterday?.labels?.length > 0 && (
                      <View style={styles.chartWrapper}>
                        <LineChart
                            data={{
                                labels: beforeYesterday.labels,
                                datasets: [{ data: beforeYesterday.values }]
                            }}
                            width={width * 0.9}
                            height={height * 0.3}
                            chartConfig={chartConfig}
                            style={{ borderRadius: 20, marginVertical: 10 }}
                            bezier
                        />
                      </View>
                    )}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f7f7f7'
    },
    headerContainer: {
        flexDirection: 'row',
        paddingVertical: 20,
        paddingHorizontal: 15,
        backgroundColor: '#FF6B6B',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3,
    },
    backBtn: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backBtnText: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        flex: 1,
        textAlign: 'center',
    },
    statsContainer: {
        paddingHorizontal: 15,
        paddingVertical: 15,
        backgroundColor: '#f7f7f7',
    },
    statCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderLeftWidth: 4,
        borderLeftColor: '#FF6B6B',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
        fontWeight: '600',
    },
    statValue: {
        fontSize: 32,
        color: '#FF6B6B',
        fontWeight: 'bold',
    },
    sectionContainer: {
        paddingHorizontal: 15,
        paddingVertical: 15,
        backgroundColor: '#f7f7f7',
    },
    sectionHeader: {
        marginBottom: 15,
        paddingBottom: 10,
        borderBottomWidth: 2,
        borderBottomColor: '#FF6B6B',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    tempContainer: {
        flexDirection: 'row',
        marginBottom: 15,
        backgroundColor: 'white',
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    tempCard: {
        flex: 1,
        paddingVertical: 15,
        paddingHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tempLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 8,
        fontWeight: '600',
    },
    tempValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#E63946',
    },
    chartWrapper: {
        backgroundColor: 'white',
        borderRadius: 15,
        paddingVertical: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
});
