import React from 'react';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/SensorNavigator';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SensorDetail } from '../components/SensorDetail';
import { SensorData } from '../interfaces/sensorInterface';
import { useTemperatureColor } from '../hooks/useTypeColorTemp';

interface Props extends StackScreenProps<RootStackParams, 'SensorScreens'> { };

export const SensorScreens = ({ route, navigation }: Props) => {
    const { sensor } = route.params as { sensor: SensorData };
    const { color, lightColor } = useTemperatureColor(sensor.temperatura_fg);

    if (!sensor) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator color="black" size={60} />
            </View>
        );
    }

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('es-ES');
    };

    return(
        <View style={{ flex: 1 }}>
            <View>
                <View
                    style={{
                        ...style.leftContainer,
                        backgroundColor: color
                    }}
                />
                <View
                    style={{
                        ...style.rigthContainer,
                        backgroundColor: lightColor
                    }}
                />
            </View>
         
            <View style={ style.headerContainer }>
                <TouchableOpacity
                    onPress={ () => navigation.goBack() }
                    style={ style.backBtn }
                >
                    <View>
                        <Text style={ style.row }>← </Text>
                        <Text style={ style.sensorName }>
                            Sensor { sensor._id.substring(0, 8) }
                        </Text>
                    </View>
                </TouchableOpacity>
            </View>
  
            <SensorDetail sensor={sensor} />
        </View>
    );
}

const style = StyleSheet.create({
    leftContainer: {
        position: "absolute",
        left: 0,
        height: 200,
        width: "50%",
        backgroundColor: "#FF6B6B",
        borderTopLeftRadius: 1000,
    },
    rigthContainer: {
        position: "absolute",
        right: 0,
        height: 200,
        width: "50%",
        backgroundColor: "#E63946",
        borderBottomRightRadius: 1000,
    },
    headerContainer: {
        alignItems: "center",
        height: 200,
        zIndex: 999,
        borderBottomRightRadius: 1000,
        borderBottomLeftRadius: 1000,
        justifyContent: "center",
    },
    backBtn: {
        position: "absolute",
        left: -10,
        top: -30
    },
    row: {
        color: "white",
        fontSize: 70,
        top: 20,
        left: 15
    },
    sensorName: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        alignSelf: "flex-start",
        left: 20,
        marginTop: 10,
    },
});
