# Mis Notas - Expo App 📓📸

Una aplicación de notas para **guardar texto e imágenes**, usando **Expo**, **React Native**, y **Expo Router**. Permite tomar fotos con la cámara, elegir imágenes de la galería y organizar tus ideas de manera sencilla.

---

## Funcionalidades principales

- Crear, editar y eliminar notas.
- Agregar imágenes desde la **cámara del dispositivo** o la **galería**.
- Visualizar tus notas en una lista con preview de imágenes.
- Guardar cambios en tiempo real.
- Compatible con **Android**, **iOS**, y **Web** (la cámara funciona solo en dispositivos móviles).

---

## Comenzar

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar la app

```bash
npx expo start
```

- Esto abrirá el **Metro Bundler** en tu navegador.
- Desde ahí podrás ejecutar la app en:

  - [Desarrollo con Expo Go](https://expo.dev/go)
  - Emulador de Android
  - Simulador de iOS
  - Navegador web (con limitaciones para la cámara)

---

## Estructura del proyecto

- **app/** → Contiene las pantallas de la app usando **file-based routing**:

  - `app/index.tsx` → Pantalla principal con lista de notas.
  - `app/note/[id].tsx` → Detalle y edición de una nota.

- **hooks/NotesContext.tsx** → Contexto para manejar las notas (crear, actualizar, borrar).
- **assets/** → Imágenes y recursos estáticos.

---

## Características técnicas

- **Expo Router**: navegación basada en archivos.
- **Expo Camera**: integración de cámara dentro de la app.
- **Expo Image Picker**: elegir fotos desde la galería.
- **React Context & Hooks**: manejo de estado de las notas.
- **Modal & FlatList**: UI moderna y responsive.

---

## Recomendaciones

- En **web**, la función de cámara abrirá la galería debido a limitaciones del navegador.
- En móvil, asegúrate de otorgar permisos de cámara y galería para usar todas las funcionalidades.

---

## Reiniciar proyecto

Si querés empezar con un proyecto limpio:

```bash
npm run reset-project
```

Esto moverá el código inicial a **app-example/** y creará un **app/** vacío listo para desarrollar.

---

## Recursos útiles

- [Documentación de Expo](https://docs.expo.dev/)
- [Guía de Expo Router](https://docs.expo.dev/router/introduction/)
- [Tutorial de Expo](https://docs.expo.dev/tutorial/introduction/)

---

## Comunidad

- [Expo en GitHub](https://github.com/expo/expo)
- [Discord de Expo](https://chat.expo.dev)
