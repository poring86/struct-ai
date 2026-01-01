# StructAI - Structured Output Generator

Este é um projeto full-stack que demonstra a geração de saídas estruturadas em JSON utilizando modelos de IA (Gemini, Groq, OpenAI). O projeto é composto por um frontend em Next.js e um backend em Express.

## Estrutura do Projeto

-   **client/**: Frontend desenvolvido em Next.js.
-   **backend/**: API REST desenvolvida em Node.js/Express.

## Funcionalidades

### Frontend (Client)
-   Interface moderna e responsiva construída com **Next.js** e **TailwindCSS**.
-   Interação dinâmica com o usuário para envio de prompts.
-   Visualização clara das respostas estruturadas.

### Backend (Server)
-   **Integração com IA**: Suporte a múltiplos provedores (Google Gemini, Groq, OpenAI) via **LangChain**.
-   **Validação de Dados**: Garante que a saída da IA siga um esquema estrito usando **Zod**.
-   **API REST**: Endpoints para processar requisições do frontend.

## Tecnologias Utilizadas

-   **Frontend**: React, Next.js, TailwindCSS, Lucide React.
-   **Backend**: Node.js, TypeScript, Express, LangChain, Zod, Dotenv.
-   **Ferramentas**: npm, Git.

## Como Utilizar

### Pré-requisitos
-   Node.js (v20 ou superior).
-   npm.

### Instalação e Configuração

1.  **Clone o repositório**:
    ```bash
    git clone <url-do-repositorio>
    cd json_structured_output_complete
    ```

2.  **Configurar o Backend**:
    -   Entre na pasta `backend`:
        ```bash
        cd backend
        ```
    -   Instale as dependências:
        ```bash
        npm install
        ```
    -   Crie um arquivo `.env` e configure as chaves de API:
        ```env
        PORT=5000
        PROVIDER=groq # ou gwemini, openai
        GROQ_API_KEY=sua_chave
        GOOGLE_API_KEY=sua_chave
        OPENAI_API_KEY=sua_chave
        ```
    -   Inicie o servidor:
        ```bash
        npm run dev:server
        ```

3.  **Configurar o Frontend**:
    -   Em um novo terminal, entre na pasta `client`:
        ```bash
        cd client
        ```
    -   Instale as dependências:
        ```bash
        npm install
        ```
    -   Inicie o servidor de desenvolvimento:
        ```bash
        npm run dev
        ```

4.  **Acessar a Aplicação**:
    -   Abra o navegador em `http://localhost:3000`.

## Contribuição
Sinta-se à vontade para abrir issues ou enviar pull requests para melhorias.
