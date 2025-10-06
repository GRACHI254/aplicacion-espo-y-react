// importtando React, y los componentes de react native necesarios como view,text,image,TextInput y button.
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

/**
 * Estructura basica del componente de tarjeta de perfil
 */
/*componente principal*/
export default function App() {
  // Estado del teléfono editable
  const [phone, setPhone] = useState('');


  const user = {
    name: 'Juan Pérez',
    email: 'juan.perez@example.com',
    // Imagen remota por defecto; para local usa: require('./assets/profile.jpg')
    imageUri: 'https://i.pravatar.cc/300',
  };

  const handleSave = () => {
    // Validación simple
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 6) {
      Alert.alert('Número inválido', 'Introduce un número de teléfono válido.');
      return;
    }

    // Aquí podrías enviar al servidor o guardar en AsyncStorage
    Alert.alert('Guardado', 'Tus cambios se han guardado correctamente.');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Mi Perfil</Text>

        {/* Componente personalizado */}
        <ProfileCard imageUri={user.imageUri} name={user.name} email={user.email} />

        {/* Formulario */}
        <View style={styles.form}>
          <Text style={styles.label}>Teléfono</Text>
          <TextInput
            style={styles.input}
            placeholder="+34 600 000 000"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            returnKeyType="done"
          />

          <View style={styles.buttonWrapper}>
            <Button title="Guardar cambios" onPress={handleSave} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#0f1724',
    flexGrow: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
  },

  // Tarjeta (efecto: sombra y bordes redondeados)
  card: {
    width: '100%',
    backgroundColor: '#111827',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    // sombra iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    // elevación Android
    elevation: 6,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40, // borde redondeado circular
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#fff',
  },
  cardText: {
    flex: 1,
  },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  email: {
    color: '#9ca3af',
  },

  // Formulario
  form: {
    width: '100%',
  },
  label: {
    color: '#d1d5db',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  buttonWrapper: {
    marginTop: 8,
  },
});
