import { Pressable, StyleSheet, Text } from 'react-native';

import { cores } from '@/estilos';

type Props = {
  titulo: string;
  onPress: () => void;
  tipo?: 'primario' | 'perigo' | 'neutro';
};

const fundos = {
  primario: cores.primaria,
  perigo: cores.perigo,
  neutro: cores.neutro,
};

export function Botao({ titulo, onPress, tipo = 'primario' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.botao, { backgroundColor: fundos[tipo], opacity: pressed ? 0.8 : 1 }]}>
      <Text style={styles.titulo}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
