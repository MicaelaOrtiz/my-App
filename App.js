import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import List from './tp2/list';
import Form from './tp2/form';
import { initDb } from './db';
import { Text } from 'react-native';

const Stack = createStackNavigator();

export default function App() {
  const [dbInitialized, setDbInitialized] = useState(false);
  const [renderError, setRenderError] = useState(null);

  useEffect(() => {
    initDb()
      .then(() => setDbInitialized(true))
      .catch(err => console.error("Error al inicializar la base de datos:", err));
  }, []);

  // ⬇️ Detectar errores al renderizar
  try {
    if (!dbInitialized) {
      return (
        <Text style={{
          flex: 1,
          textAlign: 'center',
          textAlignVertical: 'center',
          color: 'white',
          backgroundColor: '#000'
        }}>
          Cargando Base de Datos...
        </Text>
      );
    }

    return (
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="List"
          screenOptions={{
            headerStyle: { backgroundColor: '#101010' },
            headerTintColor: '#fff',
          }}
        >
          <Stack.Screen
            name="List"
            component={List}
            options={{ title: '📦 Lista de Items' }}
          />
          <Stack.Screen
            name="Form"
            component={Form}
            options={{ title: '📝 Agregar / Editar Item' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    );

  } catch (error) {
    console.error('❌ Error al renderizar pantalla:', error);
    setRenderError(error);
  }

  if (renderError) {
    return (
      <Text style={{ color: 'red', marginTop: 50, textAlign: 'center' }}>
        Error al renderizar pantalla. Ver consola.
      </Text>
    );
  }

  return null;
}
