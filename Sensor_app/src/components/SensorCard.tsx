import React from "react";
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParams } from "../navigator/SensorNavigator";
import { SensorData } from "../interfaces/sensorInterface";
import { useTemperatureColor } from "../hooks/useTypeColorTemp";

interface Props {
    sensor: SensorData;
}

export const SensorCard = ({sensor}: Props) => {
    const widthDimension = Dimensions.get('window').width;
    const { color, lightColor, status } = useTemperatureColor(sensor.temperatura_fg);
    
    type SensorCardNavigationProp = StackNavigationProp<RootStackParams, 'SensorScreens'>;
    const navigation = useNavigation<SensorCardNavigationProp>();

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('es-ES');
    };

    return (
        <View>  
            <TouchableOpacity
                onPress={ () => navigation.navigate("SensorScreens", { sensor }) }
                activeOpacity={ 0.8 }
            >
                <View
                    style={{
                        ...style.cardContainer,
                        width: widthDimension * 0.4,
                    }}
                >
                    <View
                        style={{
                            ...style.backgroundTop,
                            backgroundColor: color
                        }}
                    />
                    <View
                        style={{
                            ...style.backgroundButtom,
                            backgroundColor: color
                        }}
                    />
                    <Text
                        style={ style.titulo }
                    >
                        Informacion
                    </Text>
                    <Text
                        style={ style.temperatura }
                    >
                        { sensor.temperatura_fg ? sensor.temperatura_fg.toFixed(1) : 'N/A' }°F
                    </Text>
                    <Text
                        style={[ style.estado, { color: lightColor } ]}
                    >
                        { status }
                    </Text>
                    <Text
                        style={ style.fecha }
                    >
                        { formatDate(sensor.fecha) }
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const style = StyleSheet.create({
    cardContainer: {
        marginHorizontal: 10,
        width: 120,
        height: 140,
        marginBottom: 25,
        borderRadius: 20,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center"
    },
    backgroundTop: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: "50%",
        transform: [
            { rotateX: "20deg" },
            { rotateY: "-40deg" },
            { scale: 2 }
        ]
    },
    backgroundButtom: {
        position: "absolute",
        top: "50%",
        left: 0,
        right: 0,
        bottom: 0,
        transform: [
            { rotateX: "20deg" },
            { rotateY: "-40deg" },
            { scale: 2 }
        ]
    },
    titulo: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5,
        zIndex: 1
    },
    temperatura: {
        color: "white",
        fontSize: 14,
        marginBottom: 5,
        zIndex: 1
    },
    estado: {
        fontSize: 12,
        fontWeight: "600",
        marginBottom: 5,
        zIndex: 1,
        textTransform: 'capitalize'
    },
    fecha: {
        color: "#FFE082",
        fontSize: 12,
        fontWeight: "600",
        zIndex: 1
    }
});
