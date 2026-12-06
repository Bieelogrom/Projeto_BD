# Projeto BD

| Pasta | O que é | Stack |
|---|---|---|
| [`projeto/`](projeto/) | Backend (API REST) | Spring Boot 4 · Java 21 · Maven · MySQL · Flyway |
| [`aplicativo/`](aplicativo/) | App mobile | React Native · Expo · TypeScript · Expo Router |

## Pré-requisitos

- **JDK 21**: confira com `java -version`
- **MySQL** rodando localmente
- **Node.js LTS**: confira com `node -v`
- **Expo Go** instalado no celular (Play Store / App Store)

> O Maven não precisa ser instalado, porque o projeto já traz o wrapper (`mvnw`).

---

## Backend (Spring)

### 1. Configurar o `.env`

As credenciais do banco **não ficam no código**. O `application.properties` lê as variáveis `DB_URL`, `DB_USER` e `DB_PASSWORD` de um arquivo `.env` dentro de `projeto/`.

Copie o modelo e preencha com os seus dados:

```bash
cd projeto
cp .env.example .env          # Git Bash / Linux / macOS
copy .env.example .env        # CMD / PowerShell
```

```properties
DB_URL=jdbc:mysql://localhost:3306/projeto_bd?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=America/Sao_Paulo
DB_USER=root
DB_PASSWORD=sua_senha_real
```

| Variável | O que é |
|---|---|
| `DB_URL` | URL JDBC do MySQL. O `createDatabaseIfNotExist=true` cria o banco `projeto_bd` se ele não existir, então não é preciso rodar `CREATE DATABASE` |
| `DB_USER` | Usuário do MySQL |
| `DB_PASSWORD` | Senha desse usuário |

> O `.env` está no `.gitignore`. **Nunca faça commit dele**, só do `.env.example`.
> O arquivo é encontrado tanto rodando a partir de `projeto/` quanto da raiz do repositório. Se aparecer `Could not resolve placeholder 'DB_URL'`, o `.env` não foi encontrado ou está com o nome errado.

### 2. Migrations (Flyway)

O schema do banco é versionado pelo **Flyway**. Ao subir a aplicação, ele executa automaticamente os scripts que ainda não rodaram, em ordem de versão. O Hibernate está em `ddl-auto=validate`, ou seja, **ele não cria nem altera tabelas**, só confere se as entidades batem com o banco.

Os scripts ficam em [`projeto/src/main/resources/db/migration/`](projeto/src/main/resources/db/migration/):

| Script | O que faz |
|---|---|
| `V1__create_table_fornecedor.sql` | Cria a tabela `fornecedor` |
| `V2__create_table_notafiscal.sql` | Cria a tabela `nota_fiscal` |
| `V3__create_procedure.sql` | Cria a procedure `sp_inserir_nota_fiscal` |
| `V4__insert_dados.sql` | Insere dados de exemplo (3 fornecedores e 5 notas) |
| `V5__add_constraint_uqnotafiscal.sql` | Adiciona a constraint `UNIQUE` em `nota_fiscal.numero` |

O histórico do que já foi aplicado fica na tabela `flyway_schema_history`.

**Para mudar o banco, crie uma nova migration:**

1. Crie um arquivo com a próxima versão, por exemplo `V6__add_coluna_x.sql` (são **dois** underlines depois do número).
2. Escreva o SQL da alteração.
3. Suba a aplicação. O Flyway aplica só o `V6`.
4. Ajuste a entidade em `model/` para continuar batendo com a tabela, senão o `validate` do Hibernate falha.

> ⚠️ **Nunca edite uma migration que já rodou.** O Flyway guarda um checksum de cada script e a aplicação não sobe se ele mudar (`Validate failed: Migration checksum mismatch`). Para corrigir algo, crie uma migration nova.

**Recomeçar o banco do zero** (apaga todos os dados, só para ambiente local):

```sql
DROP DATABASE projeto_bd;
```

Na próxima vez que a aplicação subir, o banco é recriado e todas as migrations rodam de novo.

### 3. Rodar

```bash
cd projeto
./mvnw spring-boot:run        # Git Bash / Linux / macOS
mvnw.cmd spring-boot:run      # CMD / PowerShell
```

A API sobe em **http://localhost:8080**.

### 4. Testar pelo Swagger UI

Com a aplicação rodando, abra **http://localhost:8080/swagger-ui.html** no navegador (redireciona para `/swagger-ui/index.html`). A especificação OpenAPI em JSON fica em **http://localhost:8080/v3/api-docs**.

Os endpoints aparecem agrupados por tag:

| Tag | Base | Endpoints |
|---|---|---|
| **Fornecedor** | `/api/fornecedor` | `GET /listar-todos` · `POST /cadastrar` · `GET /pesquisar/{razaoSocial}` · `PUT /atualizar/{id}` · `DELETE /deletar/{id}` |
| **Nota Fiscal** | `/api/nota-fiscal` | `GET /listar-todas` · `POST /cadastrar` · `GET /pesquisar/{numero}` · `PUT /atualizar/{id}` · `DELETE /deletar` |

**Como fazer uma requisição:**

1. Clique no endpoint para expandir.
2. Clique em **Try it out**.
3. Preencha os parâmetros ou edite o JSON do corpo.
4. Clique em **Execute**. A resposta (status, corpo e o `curl` equivalente) aparece logo abaixo.

**Exemplos de corpo:**

`POST /api/fornecedor/cadastrar`

```json
{
  "cnpj": "12345678000199",
  "razaoSocial": "Fornecedor Exemplo LTDA",
  "telefone": "(11) 99999-0000",
  "email": "contato@exemplo.com.br"
}
```

`POST /api/nota-fiscal/cadastrar` (`fornecedor` é o **id** do fornecedor; `status` aceita `ABERTA` ou `PAGA`)

```json
{
  "numero": 2001,
  "dataEmissao": "2026-12-01",
  "fornecedor": 1,
  "valorTotal": 1500.00,
  "dataVencimento": "2026-12-31",
  "observacao": "Compra de suprimentos",
  "status": "ABERTA"
}
```

`DELETE /api/nota-fiscal/deletar` (recebe o corpo em JSON, não parâmetro na URL)

```json
{
  "numero": 2001,
  "fornecedor": 1
}
```

> Datas vão no formato `AAAA-MM-DD`. Se algum campo não passar na validação, a API responde **400 Bad Request**.

### Outros comandos

| Ação | Comando |
|---|---|
| Rodar os testes | `./mvnw test` |
| Gerar o `.jar` | `./mvnw clean package` |
| Rodar o `.jar` | `java -jar target/projeto-0.0.1-SNAPSHOT.jar` |

---

## Aplicativo (React Native / Expo)

### 1. Instalar as dependências (só na primeira vez)

```bash
cd aplicativo
npm install
```

### 2. Rodar

```bash
npx expo start
```

- **Celular:** abra o Expo Go e leia o QR Code. O celular precisa estar no **mesmo Wi-Fi** que o PC.
- **Emulador Android:** aperte `a` no terminal (exige Android Studio).
- **Navegador:** aperte `w`.

### Outros comandos

| Ação | Comando |
|---|---|
| Instalar uma biblioteca | `npx expo install nome-da-lib` |
| Limpar o cache | `npx expo start -c` |
| Conectar por outra rede | `npx expo start --tunnel` |
| Lint | `npm run lint` |

---

## Conectando o app à API

No celular, `localhost` aponta para o **próprio celular**, e não para o seu PC. Por isso, a URL base do axios precisa usar o IP da sua máquina:

| Onde o app roda | URL da API |
|---|---|
| Celular físico (Expo Go) | `http://<IP-do-PC>:8080`, por exemplo `http://192.168.0.10:8080` |
| Emulador Android | `http://10.0.2.2:8080` |
| Navegador (`w`) | `http://localhost:8080` (exige CORS liberado no Spring) |

Para descobrir o IP do PC, rode `ipconfig` e procure o campo **Endereço IPv4**.
Se o app não conseguir conectar, libere a **porta 8080** no Firewall do Windows para redes privadas.

---

## Ordem para rodar tudo

1. Inicie o **MySQL**
2. Confira se o `projeto/.env` existe e está preenchido (só na primeira vez)
3. Rode o **backend**: `cd projeto && ./mvnw spring-boot:run` (as migrations rodam sozinhas)
4. Abra o **Swagger** em http://localhost:8080/swagger-ui.html para conferir se a API está de pé
5. Em outro terminal, rode o **app**: `cd aplicativo && npx expo start`
