import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { BotonCantidad } from '@/components/boton-cantidad';
import { TarjetaProducto } from '@/components/tarjeta-producto';
import { ResumenPedido } from '@/components/resumen-pedido';

const PRECIO_HAMBURGUESA = 18000;

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(0);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.titulo}>Mi App de Pedidos</ThemedText>

      <TarjetaProducto
        nombre="Hamburguesa Clásica"
        precio={PRECIO_HAMBURGUESA}
        cantidad={cantidad}
        onSumar={() => setCantidad(cantidad + 1)}
        onRestar={() => setCantidad(cantidad > 0 ? cantidad - 1 : 0)}
      />

      <ResumenPedido cantidad={cantidad} precio={PRECIO_HAMBURGUESA} />

      <ThemedView style={styles.contenedorVaciar}>
        <BotonCantidad simbolo="Vaciar pedido" onPress={() => setCantidad(0)} />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { marginBottom: 20, textAlign: 'center' },
  contenedorVaciar: { marginTop: 15, backgroundColor: 'transparent' },
});
