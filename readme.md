# Trabajo Práctico 2 – Desarrollo de Aplicaciones Móviles
  
Implementa un sistema CRUD (Crear, Leer, Actualizar, Eliminar) utilizando la base de datos local SQLite.

##  Características principales

**Base de datos local:** implementada con `expo-sqlite`.
**CRUD completo:** crear, leer, actualizar y eliminar registros.
**Persistencia:** los datos se mantienen al cerrar y volver a abrir la app.
**Diseño moderno:** interfaz con gradiente oscuro utilzada en el TP1 de Películas.
**Alertas interactivas:** confirmaciones y mensajes de éxito en todas las acciones.
**Validaciones:** evita campos vacíos y cantidad no numérica.
**Botón “Volver”** en el formulario sin guardar cambios.
**Navegación básica:** entre pantalla de lista y formulario.


##  Tecnologías utilizadas

 [React Native](https://reactnative.dev/)
 [Expo](https://expo.dev/)
 [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
 [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)
 [react-navigation](https://reactnavigation.org/)


##  Estructura del proyecto

MY-APP/
│
├── App.js # Navegación principal
├── db.js # Configuración e inicialización de SQLite
├── README.md # Documentación del proyecto
└── tp2/
├── list.js # Pantalla de lista con CRUD y gradiente
└── form.js # Formulario para agregar o editar registros

## Instalación y ejecución

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/MicaelaOrtiz/appsmoviles.git
   cd MY-APP

Instalar dependencias
npm install
npx expo start 

Abrir la app

Escaneá el código QR con la app Expo Go en tu celular,
o corréla en un emulador Android/iOS.