# Frontend - Sistema de Reservas

## Visão Geral

Este repositório contém o frontend do sistema de reservas de salas, construído com React. Ele consome a API do backend para exibir e manipular reservas.

## Tecnologias Utilizadas

* **React 18**
* **React Router** – Navegação entre páginas.
* **Axios** – Requisições HTTP para o backend.
* **CSS/Inline styles** – Estilização rápida e responsiva.

## Estrutura do Projeto

```
/src
  ├─ components/      # Componentes React
  ├─ pages/           # Páginas do sistema
  └─ services/        # Configuração de APIs (Axios)

/public               # Arquivos públicos
package.json          # Dependências e scripts npm
package-lock.json     # Lock file do npm
README.md
```

## Pré-requisitos

* Node.js >=18
* npm ou yarn
* Backend rodando (ver README do backend)

## Como Rodar

1. Criar pasta para os arquivos:

cd <PASTA_FRONTEND>


2. Instale as dependências:

npm install
# ou
yarn install


3. Configure a URL base do backend:

* Abra `src/services/api.js` e ajuste a `baseURL` para apontar para seu backend:

```javascript
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000', // URL do backend
});
```

4. Rode a aplicação:

npm start
# ou
yarn start


5. Acesse no navegador:

http://localhost:5173


## Observações

* Certifique-se que o backend está rodando antes do frontend.


## Rodando o Sistema Completo

1. Inicie o backend (`uvicorn app.main:app --reload`).
2. Inicie o frontend (`npm start`).
3. Acesse a interface em `http://localhost:5173`.
