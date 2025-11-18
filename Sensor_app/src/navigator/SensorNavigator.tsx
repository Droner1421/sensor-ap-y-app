import { createStackNavigator } from "@react-navigation/stack";
import { HomeSensores } from "../screens/HomeSensores";
import { SensorScreens } from "../screens/SensorScreens";
import { GraficosGenerales } from "../screens/GraficosGenerales";
import { StackNavigationProp } from '@react-navigation/stack';
import { SensorData } from '../interfaces/sensorInterface';

type SensorCardNavigationProp = StackNavigationProp<RootStackParams, 'SensorScreens'>;

export type RootStackParams = {
    HomeSensores: undefined;
    SensorScreens: { sensor: SensorData };
    GraficosGenerales: undefined;
}

export const SensorNavigator = () => {
    const Stack = createStackNavigator<RootStackParams>();
    
    return (
        <Stack.Navigator
            initialRouteName="HomeSensores"
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="HomeSensores" component={ HomeSensores } />
            <Stack.Screen name="SensorScreens" component={ SensorScreens } />
            <Stack.Screen name="GraficosGenerales" component={ GraficosGenerales } />
        </Stack.Navigator>
    );
}
