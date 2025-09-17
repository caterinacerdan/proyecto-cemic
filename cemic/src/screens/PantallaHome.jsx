import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function PantallaHome({ route, navigation }) {
  const { nombreUsuario = 'Usuario'} = route.params || {};

  const manejarCerrarSesion = () => {
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Tarjeta de credencial / saludo */}
      <View style={styles.card}>
        <Text style={styles.saludo}>¡Hola, {nombreUsuario}!</Text>
        {/* {numeroAfiliado ? (
          <Text style={styles.afiliado}>Afiliado: {numeroAfiliado}</Text>
        ) : null} */}
        <TouchableOpacity style={styles.linkWrapper}>
          <Text style={styles.link}>Ver credencial</Text>
        </TouchableOpacity>
      </View>

      {/* Sección principal */}
      <Text style={styles.subtitulo}>¿Qué querés hacer hoy?</Text>
      {/* Aquí podés poner las tarjetas/botones de "Solicitar turno", etc. */}

      <View style={styles.grid}>
        <TouchableOpacity style={styles.cardOption}>
          <Ionicons name="calendar-outline" size={30} color="#8bca43ff'" style={styles.icon}/>
          <Text style={styles.cardTitle}>Solicitar turno</Text>
          <Text style={styles.cardDesc}>Agendá un turno médico o estudio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cardOption}>
          <Text style={styles.cardTitle}>Buscar guardia</Text>
          <Text style={styles.cardDesc}>Consultá las diferentes guardias</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cardOption}>
          <Text style={styles.cardTitle}>Ver Cartilla</Text>
          <Text style={styles.cardDesc}>Explorá centros y profesionales</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cardOption}>
          <Text style={styles.cardTitle}>Emergencias</Text>
          <Text style={styles.cardDesc}>Llamá a nuestra línea de urgencias</Text>
        </TouchableOpacity>
      </View>

      {/* Cerrar sesión */}
      <TouchableOpacity onPress={manejarCerrarSesion} style={styles.logout}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f2faf3ff' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 24,
    elevation: 3,
  },
  saludo: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 6,
  },
  afiliado: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  linkWrapper: {
    marginTop: 4,
  },
  link: {
    color: '#43CA8E',
    fontWeight: '600',
  },
  subtitulo: {
    fontSize: 16,
    marginBottom: 12,
    color: '#333',
  },
  logout: {
    marginTop: 30,
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  logoutText: {
    color: '#444',
    fontWeight: '500',
  },
   subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  cardOption: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    width: '47%',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  cardDesc: {
    fontSize: 14,
    color: '#666',
  },
});
