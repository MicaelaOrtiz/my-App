import * as SQLite from 'expo-sqlite';

// 👇 Esto es solo para verificar que SQLite se cargó correctamente
console.log('SQLite:', SQLite);

let db;

export const getDB = () => {
  if (!db) db = SQLite.openDatabase('tp2.db');
  return db;
};

export const initDb = () => {
  const database = getDB();
  return new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, descripcion TEXT, cantidad INTEGER);',
        [],
        () => resolve(),
        (_, error) => reject(error)
      );
    });
  });
};
