import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { cores } from '@/estilos';

type Props = TextInputProps & {
  rotulo: string;
};

export function Campo({ rotulo, style, ...resto }: Props) {
  return (
    <View style={styles.grupo}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <TextInput placeholderTextColor={cores.textoSecundario} style={[styles.entrada, style]} {...resto} />
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: {
    gap: 4,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.texto,
  },
  entrada: {
    backgroundColor: cores.superficie,
    borderColor: cores.borda,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: cores.texto,
  },
});
