import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import PantallaBienvenida from "./screens/PantallaBienvenida";
import PantallaLogin from "./screens/PantallaLogin";
import PantallaHome from "./screens/PantallaHome";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return(
            <Stack.Navigator initialRouteName="Bienvenida">
                <Stack.Screen name="Bienvenida" component={PantallaBienvenida}/>
                <Stack.Screen name="Login" component={PantallaLogin}/>
                <Stack.Screen name="Home" component={PantallaHome}/> 
            </Stack.Navigator>
    
    );   
}