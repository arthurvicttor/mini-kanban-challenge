## Fluxo Detalhado

### 1. 🎯 Acesso ao Sistema

**Ação:** Usuário abre a aplicação no navegador
**Sistema:**

- Frontend carrega (localhost:3000)
- Requisição GET para /tasks
- Backend retorna tarefas existentes
- Renderização do board com 3 colunas

### 2. 👀 Visualização do Board

**Estado:**

- 3 colunas: A Fazer, Em Progresso, Concluídas
- Tarefas distribuídas por status
- Contador de tarefas por coluna
- Formulário de criação no topo

### 3. ➕ Criação de Tarefa

**Ação:** Preencher formulário e clicar "Adicionar Tarefa"
**Validações:**

- ✅ Título obrigatório
- ✅ Descrição opcional
  **Fluxo:**

1. POST para /tasks com dados da tarefa
2. Backend valida e cria tarefa com status "todo"
3. Frontend atualiza a coluna "A Fazer"
4. Formulário é limpo

### 4. ✏️ Edição de Tarefa

**Ação:** Clicar "Editar" em uma tarefa
**Fluxo:**

1. Tarefa entra em modo de edição
2. Campos de título e descrição ficam editáveis
3. Botões "Salvar" e "Cancelar" aparecem
4. Ao salvar: PUT para /tasks/{id}
5. Backend atualiza e retorna tarefa modificada
6. Frontend atualiza a visualização

### 5. 🎯 Drag & Drop entre Colunas

**Ação:** Arrastar tarefa para outra coluna
**Fluxo:**

1. Usuário inicia drag (onDragStart)
2. Tarefa fica semi-transparente
3. Usuário solta na coluna destino (onDrop)
4. Frontend detecta nova coluna (status)
5. PUT para /tasks/{id} com novo status
6. Backend atualiza e frontend move a tarefa

### 6. 🗑️ Exclusão de Tarefa

**Ação:** Clicar "Excluir" em uma tarefa
**Fluxo:**

1. Confirmação implícita (ação imediata)
2. DELETE para /tasks/{id}
3. Backend remove tarefa do storage
4. Frontend remove tarefa da interface

## Estados da Interface

### Loading States

- ⏳ Carregando tarefas iniciais
- ⏳ Enviando dados para API
- ⏳ Processando drag & drop

### Error States

- ❌ Falha ao carregar tarefas
- ❌ Erro de validação no formulário
- ❌ Falha na comunicação com API

### Success States

- ✅ Tarefa criada com sucesso
- ✅ Tarefa atualizada com sucesso
- ✅ Tarefa movida com sucesso
- ✅ Tarefa excluída com sucesso

## Fluxos Alternativos

### Tarefa sem Título

1. Usuário tenta criar tarefa sem título
2. Frontend impede envio (required attribute)
3. Campo título recebe destaque visual

### Coluna Vazia

1. Coluna sem tarefas exibe estado vazio
2. Mensagem "Nenhuma tarefa" é mostrada
3. Área de drop ainda funciona para receber tarefas

### Erro de Rede

1. Requisição falha por problemas de conexão
2. Mensagem de erro é exibida ao usuário
3. Botão de tentar novidade é oferecido
