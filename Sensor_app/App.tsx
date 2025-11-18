import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SensorNavigator } from './src/navigator/SensorNavigator';


export const App = () => {
  return (
    <NavigationContainer>
      <SensorNavigator />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

export default App;