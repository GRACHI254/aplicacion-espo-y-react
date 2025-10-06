import { HelloWave } from '@/components/hello-wave'; // Asegúrate de que la ruta sea correcta
import ParallaxScrollView from '@/components/parallax-scroll-view'; // Asegúrate de que la ruta sea correcta
import { useState } from 'react';
import { Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSaveChanges = () => {
    console.log("Número guardado:", phoneNumber);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')} // Asegúrate de que la imagen exista en esta ruta
          style={styles.reactLogo}
        />
      }>
      {/* Título de bienvenida */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Welcome!</Text>
        <HelloWave />
      </View>

      {/* Información del usuario */}
      <View style={styles.userInfoContainer}>
        <Image
          source={{ uri: 'https://example.com/profile-pic.jpg' }} // Asegúrate de que esta URL sea válida o usa require() para una imagen local
          style={styles.profileImage}
        />
        <Text style={styles.userName}>Juan Pérez</Text>
        <Text style={styles.email}>juanperez@example.com</Text>
      </View>

      {/* Campo para actualizar el número de teléfono */}
      <View style={styles.stepContainer}>
        <Text style={styles.subtitle}>Actualizar número de teléfono</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu número de teléfono"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />
        <Button title="Guardar cambios" onPress={handleSaveChanges} />
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  userInfoContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50, // Haciendo la imagen redonda
    marginBottom: 10,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    color: '#9ca3af',
    marginBottom: 20,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
  },
});

