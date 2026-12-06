import { Alert, Platform } from 'react-native';

type NavegadorWeb = {
  alert: (mensagem: string) => void;
  confirm: (mensagem: string) => boolean;
};

const web = globalThis as unknown as NavegadorWeb;

export function erro(mensagem: string) {
  const texto = 'Não foi possível completar a ação!\n' + mensagem;
  if (Platform.OS === 'web') {
    web.alert(texto);
    return;
  }
  Alert.alert(texto);
}

export function sucesso(mensagem: string) {
  if (Platform.OS === 'web') {
    web.alert(mensagem);
    return;
  }
  Alert.alert(mensagem);
}

export function confirmar(pergunta: string): Promise<boolean> {
  if (Platform.OS === 'web') {
    return Promise.resolve(web.confirm(pergunta));
  }
  return new Promise((resolve) => {
    Alert.alert(
      pergunta,
      undefined,
      [
        { text: 'Não', style: 'cancel', onPress: () => resolve(false) },
        { text: 'Sim', onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) },
    );
  });
}
