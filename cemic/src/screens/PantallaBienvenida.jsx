import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native"

export default function PantallaBienvenida({navigation}){
    return (
    <View style={styles.container}>
        <Text style={styles.titulo}>CEMIC</Text>
        <Text style={styles.subtitulo}>¡Bienvenido a tu app de afiliado!</Text>
    
        <TouchableOpacity style={styles.boton} onPress={()=> navigation.navigate("Login")}>
            <Text style={styles.textoBoton}>Ingresar</Text>
        </TouchableOpacity>
    </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffc3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#43CA8E',
  },
  subtitulo: {
    fontSize: 18,
    marginBottom: 40,
    color: '#000000ff',
  },
  boton: {
    backgroundColor: '#43CA8E',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});