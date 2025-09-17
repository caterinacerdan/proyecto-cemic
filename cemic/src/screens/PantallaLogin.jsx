import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function PantallaLogin({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');

  const manejarLogin = () => {
    if (usuario.trim() === '' || contrasena.trim() === '') {
      Alert.alert('Error', 'Por favor completá ambos campos');
      return;
    }

    // 🔐 Acá podrías hacer una petición real a un backend
    // Alert.alert('¡Bienvenido/a!', `Usuario: ${usuario}`);

    // Ejemplo: ir a una nueva pantalla (Home o Turnos)
    navigation.navigate("Home", {
      nombreUsuario: usuario,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Inicio de Sesión</Text>

      <TextInput
        style={styles.input}
        placeholder="DNI o correo electrónico"
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={contrasena}
        onChangeText={setContrasena}
        secureTextEntry
      />

      <TouchableOpacity style={styles.boton} onPress={manejarLogin}>
        <Text style={styles.textoBoton}>Iniciar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c1e6d4ff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#43CA8E',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 15,
    borderRadius: 6,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  boton: {
    backgroundColor: '#43CA8E',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 10,
  },
  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
