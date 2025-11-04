import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { getDB } from '../db';
import { LinearGradient } from 'expo-linear-gradient';

export default function ListScreen() {
  const [items, setItems] = useState([]);
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const db = getDB();

  useEffect(() => {
    if (isFocused) loadItems();
  }, [isFocused]);

  const loadItems = () => {
    db.transaction(tx => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, descripcion TEXT, cantidad INTEGER);'
      );
      tx.executeSql('SELECT * FROM items;', [], (_, { rows }) => setItems(rows._array));
    });
  };

  const deleteItem = id => {
    Alert.alert(' Confirmar', '¿Eliminar este registro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          db.transaction(tx => {
            tx.executeSql(
              'DELETE FROM items WHERE id = ?;',
              [id],
              () => {
                Alert.alert(' Éxito', 'Item eliminado correctamente');
                loadItems();
              },
              (_, error) => console.error('Error al eliminar:', error)
            );
          });
        },
      },
    ]);
  };

  return (
    <LinearGradient
      colors={['#202020', '#101010', '#000000']}
      style={styles.container}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    >
      <Button title=" Agregar nuevo" onPress={() => navigation.navigate('Form')} color="#4A90E2" />

      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nombre}</Text>
            <Text style={styles.cardText}> {item.descripcion}</Text>
            <Text style={styles.cardText}> Cantidad: {item.cantidad}</Text>
            <View style={styles.actions}>
              <Button title=" Editar" onPress={() => navigation.navigate('Form', { item })} />
              <Button title=" Eliminar" color="#E74C3C" onPress={() => deleteItem(item.id)} />
            </View>
          </View>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 15,
    marginTop: 15,
  },
  cardTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  cardText: { color: '#ccc', fontSize: 14 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});
