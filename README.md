# Mi App de Pedidos 🍔

App móvil de pedidos hecha con React Native + Expo para el taller **View y Theme** del programa Análisis y Desarrollo de Software (ADSO) – SENA.

## Funcionalidades

- Tarjeta de producto con nombre y precio.
- Botones `+` y `-` para cambiar la cantidad (sin permitir valores negativos).
- Resumen del pedido con el total calculado en tiempo real (formato COP).
- Botón para vaciar el pedido.
- Modo claro y modo oscuro automáticos con `ThemedView` y `ThemedText`.

## Estructura

```
app/
  _layout.tsx              # Layout raíz (navegación y barra de estado)
  index.tsx                # Pantalla principal
components/
  themed-text.tsx          # Texto que cambia de color según el tema
  themed-view.tsx          # Contenedor que cambia de fondo según el tema
  boton-cantidad.tsx       # Botón verde reutilizable
  tarjeta-producto.tsx     # Tarjeta del producto con controles de cantidad
  resumen-pedido.tsx       # Resumen con el total a pagar
constants/theme.ts         # Colores del modo claro y oscuro
hooks/                     # Hooks para leer el tema del dispositivo
```

## Cómo ejecutar

```bash
npm install
npx expo start
```

Escanear el código QR con la app **Expo Go**.

## Librerías utilizadas

| Librería | Para qué sirve |
|---|---|
| `react` | Base de los componentes y hooks como `useState` |
| `react-native` | Componentes nativos: `View`, `Text`, `TouchableOpacity`, `StyleSheet` |
| `expo` | Herramientas para crear, correr y probar la app con Expo Go |
| `expo-router` | Navegación basada en archivos dentro de `app/` |
| `expo-status-bar` | Controla el estilo de la barra de estado |
| `expo-linking` / `expo-constants` | Dependencias que necesita `expo-router` |
| `react-native-safe-area-context` | Evita que el contenido quede bajo el notch o la barra de estado |
| `react-native-screens` | Mejora el rendimiento de la navegación |
| `typescript` | Tipado estático para JavaScript (archivos `.tsx`) |

## Lista de verificación

- [x] El proyecto se creó con Expo y corre sin errores.
- [x] La estructura de archivos se mantiene limpia dentro de `app/`.
- [x] Se usaron `View` y `Text` (y sus equivalentes temáticos) correctamente.
- [x] Los botones de incremento y decremento modifican la cantidad con `useState`.
- [x] Se usan `ThemedView` y `ThemedText` con modo claro/oscuro.
- [x] El total del pedido se actualiza de forma dinámica.
