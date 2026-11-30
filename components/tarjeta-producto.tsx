import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { BotonCantidad } from '@/components/boton-cantidad';

type Props = {
  nombre: string;
  precio: number;
  cantidad: number;
  onSumar: () => void;
  onRestar: () => void;
};

// Tarjeta con el nombre, el precio y los controles de cantidad del producto
export function TarjetaProducto({ nombre, precio, cantidad, onSumar, onRestar }: Props) {
  return (
    <ThemedView style={styles.card}>
      <ThemedText type="subtitle">{nombre}</ThemedText>
      <ThemedText style={styles.precio}>$ {precio.toLocaleString('es-CO')} COP</ThemedText>

      <ThemedView style={styles.controles}>
        <BotonCantidad simbolo="-" onPress={onRestar} />
        <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>
        <BotonCantidad simbolo="+" onPress={onSumar} />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: 10, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(128, 128, 128, 0.4)' },
  precio: { fontSize: 16, opacity: 0.7, marginVertical: 10 },
  controles: { flexDirection: 'row', alignItems: 'center', gap: 15, backgroundColor: 'transparent' },
  cantidadTexto: { fontSize: 18, marginHorizontal: 10 },
});
