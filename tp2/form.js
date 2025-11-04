import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getDB } from '../db';
import { LinearGradient } from 'expo-linear-gradient';

export default function FormScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const db = getDB();
  const item = route.params?.item;

  const [nombre, setNombre] = useState(item?.nombre || '');
  const [descripcion, setDescripcion] = useState(item?.descripcion || '');
  const [cantidad, setCantidad] = useState(item?.cantidad?.toString() || '');

  const saveItem = () => {
    if (!nombre || !descripcion || !cantidad) {
      Alert.alert('⚠️ Error', 'Por favor completá todos los campos.');
      return;
    }

    const cantidadNum = parseInt(cantidad);
    if (isNaN(cantidadNum)) {
      Alert.alert('⚠️ Error', 'La cantidad debe ser un número.');
      return;
    }

    db.transaction(tx => {
      if (item) {
        tx.executeSql(
          'UPDATE items SET nombre=?, descripcion=?, cantidad=? WHERE id=?;',
          [nombre, descripcion, cantidadNum, item.id],
          () => {
            Alert.alert('✅ Éxito', 'Item actualizado correctamente');
            navigation.goBack();
          },
          (_, error) => console.error('Error al actualizar:', error)
        );
      } else {
        tx.executeSql(
          'INSERT INTO items (nombre, descripcion, cantidad) VALUES (?, ?, ?);',
          [nombre, descripcion, cantidadNum],
          () => {
            Alert.alert('✅ Éxito', 'Item guardado correctamente');
            navigation.goBack();
          },
          (_, error) => console.error('Error al guardar:', error)
        );
      }
    });
  };

  return (
    <LinearGradient
      colors={['#202020', '#101010', '#000000']}
      style={styles.container}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    >
      <View style={styles.form}>
        <TextInput
          placeholder="Nombre"
          placeholderTextColor="#ccc"
          value={nombre}
          onChangeText={setNombre}
          style={styles.input}
        />
        <TextInput
          placeholder="Descripción"
          placeholderTextColor="#ccc"
          value={descripcion}
          onChangeText={setDescripcion}
          style={styles.input}
        />
        <TextInput
          placeholder="Cantidad"
          placeholderTextColor="#ccc"
          value={cantidad}
          onChangeText={setCantidad}
          keyboardType="numeric"
          style={styles.input}
        />
        <View style={styles.buttons}>
          <Button title="💾 Guardar" onPress={saveItem} color="#4A90E2" />
          <Button title="↩️ Volver" onPress={() => navigation.goBack()} color="#777" />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  form: { backgroundColor: '#333', padding: 20, borderRadius: 10 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#555',
    marginBottom: 15,
    color: 'white',
    paddingVertical: 5,
  },
  buttons: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
