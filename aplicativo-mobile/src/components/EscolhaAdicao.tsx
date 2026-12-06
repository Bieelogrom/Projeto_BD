import { Modal, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/components/Botao';
import { cores } from '@/estilos';

type Props = {
  visivel: boolean;
  onPadrao: () => void;
  onProcedure: () => void;
  onCancelar: () => void;
};

export function EscolhaAdicao({ visivel, onPadrao, onProcedure, onCancelar }: Props) {
  return (
    <Modal transparent visible={visivel} animationType="fade" onRequestClose={onCancelar}>
      <View style={styles.fundo}>
        <View style={styles.caixa}>
          <Text style={styles.titulo}>Adicionar Nota Fiscal</Text>
          <Text style={styles.cabecalho}>Como deseja adicionar a nota?</Text>
          <Text style={styles.texto}>
            Padrão: INSERT direto pelo Java.{'\n'}Via Procedure: chama sp_inserir_nota_fiscal no banco.
          </Text>
          <View style={styles.botoes}>
            <Botao titulo="Padrão" onPress={onPadrao} />
            <Botao titulo="Via Procedure" onPress={onProcedure} />
            <Botao titulo="Cancelar" tipo="neutro" onPress={onCancelar} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  caixa: {
    backgroundColor: cores.superficie,
    borderRadius: 12,
    padding: 20,
    gap: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: cores.texto,
  },
  cabecalho: {
    fontSize: 16,
    fontWeight: '600',
    color: cores.texto,
  },
  texto: {
    fontSize: 14,
    color: cores.textoSecundario,
  },
  botoes: {
    gap: 8,
    marginTop: 8,
  },
});
