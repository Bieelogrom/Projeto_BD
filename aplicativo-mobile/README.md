Tutorial completo: do Node.js até o app rodando no celular

O passo a passo é para Windows, que é o que você está usando.

Parte 1: Instalar o Node.js
Entre em nodejs.org e baixe a versão LTS (o botão verde). O arquivo é um .msi.
Abra o instalador e clique em Next em todas as telas, mantendo as opções padrão. Deixe marcada a opção de adicionar o Node ao PATH, se ela aparecer.
Se aparecer a tela "Tools for Native Modules", pode deixar desmarcada.
Ao terminar, clique em Finish.
Feche todos os terminais abertos (inclusive o do VS Code). Isso é obrigatório para o Windows reconhecer o Node.

Importante: como você já usou o fnm antes, ele pode atrapalhar. Se aparecer algo estranho depois (versão errada ou npm não reconhecido), ignore o fnm: use sempre um terminal novo, sem rodar a linha do fnm env.

Parte 2: Liberar scripts no PowerShell

Esse passo evita o erro "a execução de scripts foi desabilitada" que apareceu antes.

Aperte a tecla Windows, digite PowerShell e abra o Windows PowerShell.
Rode:
powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
Quando perguntar, digite S e aperte Enter.
Parte 3: Confirmar que o Node funciona

No mesmo PowerShell, rode os comandos, um de cada vez:

powershell
node -v
npm -v

Os dois devem mostrar um número de versão (por exemplo v22.11.0 e 10.9.0). Se aparecer erro de "não reconhecido", feche o terminal, abra outro e tente de novo. Se continuar, reinicie o computador.

Parte 4: Instalar o Expo Go no celular

Na App Store (iPhone) ou na Play Store (Android), procure por Expo Go e instale.

Parte 5: Preparar o projeto
Extraia o aplicativo.zip. A pasta que importa é a que contém o arquivo package.json.
Abra essa pasta no Explorador de Arquivos, clique na barra de endereço, digite powershell e aperte Enter. O terminal abre já na pasta certa. Essa forma evita erros com espaços e acentos no caminho.
Confirme que está no lugar certo:
powershell
dir

Precisam aparecer package.json, app.json e a pasta src.

Se preferir digitar o caminho, use aspas:

powershell
cd "D:\Faculdade\05 - Laboratório de Banco de dados\Projeto Mobile\app"
Parte 6: Instalar as dependências
powershell
npm install

Essa etapa demora alguns minutos e só precisa ser feita uma vez. Mensagens amarelas (WARN) são normais. Espere o terminal voltar a mostrar o PS ...> antes de continuar.

Parte 7: Rodar o app
powershell
npx expo start

Aparece um QR code no terminal.

Coloque o celular e o computador na mesma rede Wi-Fi.
Abra o QR code:
iPhone: aponte a câmera do celular para o QR code e toque na notificação.
Android: abra o Expo Go, toque em Scan QR code e aponte para o QR code.
Aguarde o carregamento. O app abre na tela de Notas Fiscais, com a aba de Fornecedores ao lado.

Se o Firewall do Windows perguntar sobre o Node.js, clique em Permitir acesso.

Problemas comuns
O celular não conecta ou fica carregando sem parar: aperte Ctrl + C no terminal e rode:
powershell
npx expo start --tunnel

Esse modo funciona em redes que bloqueiam conexões entre aparelhos, como Wi-Fi de faculdade. Se pedir para instalar um pacote, aceite.

Testar sem o celular: com o Expo rodando, aperte w no terminal e o app abre no navegador.
Parar o servidor: Ctrl + C.
Abrir de novo depois: abra o PowerShell na pasta do projeto e rode só npx expo start. O npm install não precisa ser repetido.
Algum erro em vermelho: copie o texto (ou tire um print) e me mande.