import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { cores } from '@/estilos';

type Props = {
  selecionado: boolean;
  onPress: () => void;
  children: ReactNode;
};

export function CartaoItem({ selecionado, onPress, children }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.cartao, selecionado && styles.selecionado]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: cores.superficie,
    borderColor: cores.borda,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 4,
  },
  selecionado: {
    backgroundColor: cores.selecionado,
    borderColor: cores.primaria,
  },
});
