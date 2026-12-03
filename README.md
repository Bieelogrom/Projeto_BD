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

### 1. Criar o banco

```sql
CREATE DATABASE projeto_bd;
```

### 2. Configurar a conexão

Em `projeto/src/main/resources/application.properties`:

```properties
spring.application.name=projeto

spring.datasource.url=jdbc:mysql://localhost:3306/projeto_bd
spring.datasource.username=root
spring.datasource.password=sua_senha

spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
```

As tabelas são criadas pelo **Flyway**. Os scripts SQL ficam em `projeto/src/main/resources/db/migration/` e seguem o padrão `V1__descricao.sql`, `V2__descricao.sql`, ...

### 3. Rodar

```bash
cd projeto
./mvnw spring-boot:run        # Git Bash / Linux / macOS
mvnw.cmd spring-boot:run      # CMD / PowerShell
```

A API sobe em **http://localhost:8080**.
Swagger (documentação e testes): **http://localhost:8080/swagger-ui.html**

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
2. Rode o **backend**: `cd projeto && ./mvnw spring-boot:run`
3. Em outro terminal, rode o **app**: `cd aplicativo && npx expo start`
