import { StyleSheet } from 'react-native';

export const cores = {
  primaria: '#1F6FEB',
  perigo: '#C62828',
  neutro: '#5F6B7A',
  fundo: '#F5F6F8',
  superficie: '#FFFFFF',
  texto: '#1B1F24',
  textoSecundario: '#5F6B7A',
  borda: '#D0D5DD',
  selecionado: '#E3EEFF',
};

export const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    padding: 16,
    gap: 10,
    paddingBottom: 40,
  },
  formulario: {
    gap: 12,
    marginBottom: 8,
  },
  linha: {
    flexDirection: 'row',
    gap: 12,
  },
  coluna: {
    flex: 1,
  },
  botoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pesquisa: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-end',
  },
  vazio: {
    textAlign: 'center',
    color: cores.textoSecundario,
    paddingVertical: 24,
  },
});
