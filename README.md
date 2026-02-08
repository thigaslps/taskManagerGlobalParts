Global Parts Task Manager

O Global Parts Task Manager é um sistema de gerenciamento de tarefas no estilo Kanban, desenvolvido como parte de um teste técnico. O objetivo da aplicação é permitir a organização, priorização e acompanhamento do progresso de tarefas de forma visual, simples e intuitiva, simulando um fluxo real de trabalho em equipe.

✨ Funcionalidades

Visualização Kanban: Organização das tarefas em colunas de status (A Fazer, Em Progresso e Concluído), facilitando a visualização do fluxo de trabalho.

Criação de Tarefas: Cadastro de novas tarefas com título, descrição, data de conclusão, prioridade e status inicial.

Edição de Tarefas: Atualização de informações de tarefas existentes de forma rápida e prática.

Priorização: Definição de prioridade das tarefas (Baixa, Média ou Alta), auxiliando na tomada de decisão.

Alteração de Status: Movimentação das tarefas entre os status do Kanban conforme o andamento.

Exclusão de Tarefas: Remoção de tarefas que não são mais necessárias.

Design Responsivo: Interface adaptável para diferentes tamanhos de tela, garantindo boa usabilidade em desktop e mobile.

🚀 Tecnologias Utilizadas
Frontend

Next.js – Framework React para renderização no lado do servidor e organização moderna com App Router.

React – Biblioteca para construção de interfaces de usuário.

TypeScript – Tipagem estática para maior segurança e manutenibilidade do código.

Tailwind CSS – Estilização rápida e consistente utilizando utilitários CSS.

MUI (Material UI) – Componentes prontos para acelerar o desenvolvimento.

Framer Motion – Animações e transições fluidas.

React Toastify – Sistema de notificações e alertas.

Backend (API)

API REST responsável pela persistência e manipulação dos dados das tarefas.

Desenvolvida em Java 21 com Spring Boot 4.0.2.

Banco de dados relacional para armazenamento das tarefas.

📂 Estrutura do Projeto

O frontend segue a estrutura padrão do Next.js com App Router, organizada para facilitar manutenção e escalabilidade:

/app
/app/dashboard – Página principal do Kanban
/app/globals.css – Estilos globais
/app/layout.tsx – Layout raiz da aplicação
/app/page.tsx – Página inicial

/src
/utils – Funções utilitárias e comunicação com a API
/view/components – Componentes reutilizáveis de UI (Button, Input, Modal, DatePicker, etc.)
/view/ui/contents – Conteúdo específico de modais (Adicionar e Editar Tarefa)
/view/ui/dashboard – Componentes da interface do Kanban (KanbanBoard)

🔧 Componentes Principais

KanbanBoard: Componente central responsável por renderizar as colunas e tarefas.

AddTaskModal: Modal para criação de novas tarefas.

EditTaskModal: Modal para edição de tarefas existentes.

Componentes Base: Button, Input, Checkbox, DatePicker, TextArea, Modal e Loader, garantindo consistência visual e funcional.

🔗 Endpoints da API

A aplicação consome os seguintes endpoints REST para gerenciamento das tarefas:

GET /api/kanbanBoard – Retorna todas as tarefas para popular o quadro Kanban.

POST /api/addTask – Cria uma nova tarefa.

PUT /api/editTask/{id} – Atualiza os dados de uma tarefa existente.

PUT /api/changeStatusTask/{id} – Altera o status de uma tarefa.

DELETE /api/deleteTask/{id} – Remove uma tarefa.

▶️ Como Executar o Projeto
Pré-requisitos

Node.js (versão LTS recomendada)

npm

Java 21 instalado

Banco de dados configurado para a API backend

Frontend

Clone o repositório:
git clone git@github.com:thigaslps/taskManagerGlobalParts.git

Acesse a pasta do projeto:
ex.: cd taskManagerGlobalParts

Instale as dependências:
npm install

Configure o arquivo .env.local com a URL da API backend.

Inicie a aplicação:
npm run dev

A aplicação estará disponível em http://localhost:3000.

Backend

Configure as variáveis de ambiente do banco de dados.

Execute a aplicação Spring Boot normalmente pela IDE ou via Maven.

A API ficará disponível na porta configurada (ex: http://localhost:4000).

📌 Observações

Projeto desenvolvido utilizando Spring Boot 4.0.2 e Java 21.

Estrutura pensada para clareza, organização e fácil entendimento por outros desenvolvedores.

Foco em boas práticas, legibilidade de código e separação de responsabilidades.