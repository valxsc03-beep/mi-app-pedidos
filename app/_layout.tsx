import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Layout raíz: navegación sin encabezado y barra de estado automática
export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </>
  );
}
