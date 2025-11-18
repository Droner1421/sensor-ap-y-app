import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SensorData } from '../interfaces/sensorInterface';

interface Props {
    sensor: SensorData;
}

export const SensorDetail = ({ sensor }: Props) => {
    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('es-ES');
    };

    const formatTime = (date: Date) => {
        return new Date(date).toLocaleTimeString('es-ES');
    };

    return (
        <ScrollView style={styles.contenedor}>
        
            <View style={styles.seccion}>
                <Text style={styles.tituloSeccion}>Información del Sensor</Text>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>ID:</Text>
                    <Text style={styles.valor}>{sensor._id}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Estado:</Text>
                    <Text style={[styles.valor, { color: sensor.estado === 'Activo' ? '#4CAF50' : '#F44336' }]}>
                        {sensor.estado}
                    </Text>
                </View>
            </View>

     
            <View style={styles.seccion}>
                <Text style={styles.tituloSeccion}>Temperatura</Text>
                <View style={styles.filaDestacada}>
                    <Text style={styles.etiqueta}>Fahrenheit:</Text>
                    <Text style={styles.valorDestacado}>{sensor.temperatura_fg ? sensor.temperatura_fg.toFixed(2) : 'N/A'}°F</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Celsius:</Text>
                    <Text style={styles.valor}>{sensor.temperatura_c ? sensor.temperatura_c.toFixed(2) : 'N/A'}°C</Text>
                </View>
            </View>

          
            <View style={styles.seccion}>
                <Text style={styles.tituloSeccion}>Distancia</Text>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Centímetros:</Text>
                    <Text style={styles.valor}>{sensor.distacia_cm ? sensor.distacia_cm.toFixed(2) : 'N/A'} cm</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Pulgadas:</Text>
                    <Text style={styles.valor}>{sensor.distacia_inch ? sensor.distacia_inch.toFixed(2) : 'N/A'}"</Text>
                </View>
            </View>

            <View style={styles.seccion}>
                <Text style={styles.tituloSeccion}>Fecha y Hora de Registro</Text>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Fecha:</Text>
                    <Text style={styles.valor}>{formatDate(sensor.fecha)}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Hora:</Text>
                    <Text style={styles.valor}>{formatTime(sensor.fecha)}</Text>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#f7f7f7',
        padding: 15,
    },
    seccion: {
        marginBottom: 20,
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    tituloSeccion: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#E63946',
        borderBottomWidth: 2,
        borderBottomColor: '#FF6B6B',
        paddingBottom: 8,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    filaDestacada: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        paddingBottom: 10,
        borderBottomWidth: 2,
        borderBottomColor: '#FF6B6B',
        backgroundColor: '#fff3f3',
        padding: 10,
        borderRadius: 8,
    },
    etiqueta: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
        flex: 1,
    },
    valor: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
        flex: 1,
    },
    valorDestacado: {
        fontSize: 18,
        color: '#E63946',
        fontWeight: 'bold',
        flex: 1,
        textAlign: 'right',
    },
});
