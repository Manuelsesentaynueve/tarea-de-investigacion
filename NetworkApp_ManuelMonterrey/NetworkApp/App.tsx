import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Navegacion from "./componentes/Navegacion";
import Home from "./pages/Home";
import Network from "./pages/Network";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Network" component={Network} />
      </Stack.Navigator>
      <Navegacion />
    </NavigationContainer>
  );
}
