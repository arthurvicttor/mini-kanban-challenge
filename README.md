# Mini Kanban - Desafio Fullstack

Uma aplicação Kanban completa para gerenciamento de tarefas, desenvolvida com React no frontend e Go no backend. Permite criar, visualizar, editar, mover entre colunas e excluir tarefas de forma intuitiva.

## 🚀 Funcionalidades

- ✅ **CRUD Completo** - Criar, visualizar, editar e excluir tarefas
- ✅ **3 Colunas Kanban** - A Fazer, Em Progresso e Concluídas
- ✅ **Drag & Drop** - Arrastar tarefas entre colunas
- ✅ **Interface Responsiva** - Funciona em desktop e mobile
- ✅ **Persistência de Dados** - API REST com armazenamento em memória
- ✅ **Validações** - Título obrigatório, status válidos
- ✅ **Feedback Visual** - Loading, erro e estados vazios

## 🛠️ Tecnologias Utilizadas

### Frontend

- **React 18** - Biblioteca principal
- **Vite** - Build tool e dev server
- **CSS3** - Estilização com Flexbox/Grid
- **Axios** - Cliente HTTP para API

### Backend

- **Go 1.21+** - Linguagem do servidor
- **Gorilla Mux** - Roteamento HTTP
- **UUID** - Geração de IDs únicos
- **CORS** - Cross-Origin Resource Sharing

## 📦 Como Executar

### Pré-requisitos

- Go 1.21 ou superior
- Node.js 16 ou superior
- npm ou yarn

### Backend

1. Navegue até a pasta backend:

```bash
cd backend
```

2. Instale as dependências:

```bash
go mod tidy
```

3. Execute o servidor:

```bash
go run main.go handlers.go models.go
```

O backend estará rodando em: http://localhost:8080

### Frontend

1. Em outro terminal, navegue até a pasta frontend:

```bash
cd frontend
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o servidor de desenvolvimento:

```bash
npm run dev
```

O frontend estará rodando em: http://localhost:3000

## 🎯 Como Usar

- **Adicionar Tarefa:**  
  Preencha o **título** (obrigatório) e a **descrição** (opcional), depois clique em **"Adicionar Tarefa"**

- **Mover Tarefa:**  
  Arraste e solte a tarefa na **coluna desejada**

- **Editar Tarefa:**  
  Clique em **"Editar"**, modifique os campos e **salve**

- **Excluir Tarefa:**  
  Clique em **"Excluir"** para remover a tarefa

## 🔧 Decisões Técnicas

### Frontend

- **Componentização:** Separação clara entre `Task`, `Column` e `App` para melhor manutenção
- **Hooks React:** Uso de `useState` e `useEffect` para gerenciamento de estado
- **CSS Puro:** Evitamos frameworks CSS para demonstrar conhecimento fundamental
- **Drag & Drop Nativo:** Implementado com **HTML5 Drag API**, sem bibliotecas externas
- **Error Boundaries:** Tratamento de erros com feedback visual ao usuário

### Backend

- **Armazenamento em Memória:** Solução simples para MVP, fácil de migrar para banco de dados
- **Handlers Separados:** Código organizado por responsabilidade (`models`, `handlers`, `main`)
- **CORS Manual:** Implementação flexível para desenvolvimento local
- **Validações Simples:** Foco nas regras essenciais do negócio

## ⚠️ Limitações Conhecidas

- ❌ **Persistência:** Dados são perdidos ao reiniciar o servidor
- 🔒 **Autenticação:** Não há sistema de login ou autenticação
- ⚔️ **Concorrência:** Possíveis _race conditions_ em ambiente multiusuário
- 🧪 **Testes:** Nenhum teste automatizado implementado
- 🐢 **Performance:** Listas muito grandes podem afetar o desempenho

## 🚀 Melhorias Futuras

### 💾 Persistência

- Migrar para **PostgreSQL** ou **SQLite**

### 🔐 Autenticação

- Adicionar sistema de **login com JWT**

### 🧩 Testes

- Criar **testes unitários e de integração**

### ☁️ Deploy

- Usar **Docker** e configurar **CI/CD**

## 🌟 Recursos Avançados Planejados

- 🏷️ Etiquetas e categorias
- 📅 Datas de vencimento
- 🔍 Busca e filtros
- 🌙 Modo escuro

## ⚡ Otimizações Futuras

- 📄 Paginação para listas grandes
- 🔁 Cache de requisições
- 🔔 WebSockets para atualizações em tempo real
