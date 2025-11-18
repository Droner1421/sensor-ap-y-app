import React from "react";
import { View, StyleSheet, FlatList, Text, ActivityIndicator, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParams } from "../navigator/SensorNavigator";
import { useSensores } from "../hooks/useSensores";
import { SensorCard } from "../components/SensorCard";

type HomeSensoresNavigationProp = StackNavigationProp<RootStackParams, 'HomeSensores'>;

export const HomeSensores = () => {
    const { sensores, isLoading, LoadSensores } = useSensores();
    const navigation = useNavigation<HomeSensoresNavigationProp>();

    return (
        <View style={ style.root }>
            <FlatList
                data={ sensores }
                keyExtractor={ (sensor, index) => `${sensor._id}${index}` }
             
                ListHeaderComponent={(
                    <View>
                        <View style={ style.headerContainer }>
                            <Text style={ style.titulo }>Sensores</Text>
                            <TouchableOpacity
                                onPress={ () => navigation.navigate("GraficosGenerales") }
                                style={ style.chartBtn }
                            >
                                <Text style={ style.chartBtnText }>📊</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                renderItem={ ({item}) => (
                    <SensorCard sensor={item} />
                )}
                onEndReached={ LoadSensores }
                onEndReachedThreshold={ 0.2 }
               
                ListFooterComponent={(
                    <ActivityIndicator
                        style={{ height: 120 }}
                        size={ 60 }
                        color="#FF6B6B"
                    />
                )}
            />
        </View>
    );
}

const style = StyleSheet.create({
    root:{
        flex:1,
        justifyContent: "center",
        alignItems: "center"
    },
    headerContainer: {
        paddingVertical: 20,
        paddingHorizontal: 10,
        backgroundColor: '#FF6B6B',
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    titulo: {
        fontSize: 60,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        flex: 1
    },
    chartBtn: {
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'white',
    },
    chartBtnText: {
        fontSize: 20,
    }
});
