# 📝 Todo App - React + Next.js

Um projeto simples e moderno de **Lista de Tarefas (Todo App)** desenvolvido com **React e Next.js**, focado em boas práticas de desenvolvimento front-end, componentização e gerenciamento de estado.

Este projeto tem como objetivo treinar conceitos fundamentais utilizados no desenvolvimento de aplicações web modernas.

---

# 📌 Objetivo do Projeto

Criar uma aplicação onde o usuário possa:

* Adicionar tarefas
* Marcar tarefas como concluídas
* Remover tarefas
* Filtrar tarefas
* Salvar tarefas no navegador

Além disso, o projeto serve para praticar conceitos importantes do ecossistema **React** e **Next.js**.

---

# 🚀 Tecnologias Utilizadas

* **TypeScript**
* **React**
* **Next.js**
* **CSS Modules ou Tailwind CSS**
* **LocalStorage (armazenamento no navegador)**

Ferramentas de qualidade de código:

* **ESLint** → padronização do código
* **Prettier** → formatação automática

---

# 📂 Estrutura do Projeto

Uma estrutura simples e organizada:

```
todo-app
│
├── components
│   ├── TodoInput.tsx
│   ├── TodoList.tsx
│   └── TodoItem.tsx
│
├── pages
│   └── index.tsx
│
├── styles
│   └── globals.css
│
├── utils
│   └── storage.ts
│
└── README.md
```

### Explicação das Pastas

**components/**
Componentes reutilizáveis da aplicação.

**pages/**
Arquivos responsáveis pelas rotas da aplicação.

**styles/**
Arquivos de estilo global.

**utils/**
Funções auxiliares.

---

# ⚙️ Funcionalidades do Projeto

### 1️⃣ Adicionar tarefa

O usuário pode escrever uma tarefa e adicioná-la à lista.

Exemplo:

```
Estudar React
```

---

### 2️⃣ Marcar tarefa como concluída

Cada tarefa terá um **checkbox** que altera seu estado.

```
[✔] Estudar React
```

---

### 3️⃣ Remover tarefa

Cada item terá um botão para excluir.

```
Estudar React   [Remover]
```

---

### 4️⃣ Filtrar tarefas

Filtros disponíveis:

* Todas
* Concluídas
* Pendentes

---

### 5️⃣ Persistência de dados

As tarefas serão armazenadas no **LocalStorage**, permitindo que elas permaneçam mesmo após atualizar a página.

---

# 🧠 Conceitos que serão praticados

Este projeto ajuda a aprender:

### React

* `useState`
* Manipulação de arrays
* Componentização
* Props
* Eventos (`onClick`, `onChange`)

### Next.js

* Estrutura de páginas
* Renderização de componentes
* Organização de projeto

### JavaScript

* Arrays
* Objetos
* Funções
* `map()`
* `filter()`

---

# 🛠️ Passo a Passo para Criar o Projeto

## 1️⃣ Criar o projeto Next.js

```bash
npx create-next-app todo-app
```

Escolha as opções desejadas.

Depois entre na pasta:

```bash
cd todo-app
```

---

## 2️⃣ Iniciar o projeto

```bash
npm run dev
```

Abrir no navegador:

```
http://localhost:3000
```

---

## 3️⃣ Criar os componentes

Dentro da pasta **components**, criar:

```
TodoInput.jsx
TodoList.jsx
TodoItem.jsx
```

---

## 4️⃣ Criar o estado das tarefas

No arquivo principal:

```javascript
const [todos, setTodos] = useState([])
```

---

## 5️⃣ Função para adicionar tarefa

```javascript
function addTodo(text) {
  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  }

  setTodos([...todos, newTodo])
}
```

---

## 6️⃣ Função para remover tarefa

```javascript
function removeTodo(id) {
  setTodos(todos.filter(todo => todo.id !== id))
}
```

---

## 7️⃣ Função para marcar como concluída

```javascript
function toggleTodo(id) {
  setTodos(
    todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  )
}
```

---

## 8️⃣ Salvar no LocalStorage

Salvar tarefas:

```javascript
localStorage.setItem("todos", JSON.stringify(todos))
```

Carregar tarefas:

```javascript
JSON.parse(localStorage.getItem("todos"))
```

---

# 🎨 Possíveis Melhorias

Após terminar o projeto básico, você pode evoluir adicionando:

* Dark Mode
* Animações
* Drag and Drop de tarefas
* Contador de tarefas concluídas
* Integração com API

---

# 📸 Futuras melhorias para portfólio

* Interface mais profissional
* Deploy do projeto
* Versão mobile otimizada
* Testes com Jest

---

# 🌍 Deploy

Você pode publicar o projeto facilmente utilizando:

* Vercel
* Netlify

---

# 🎯 Conclusão

Este projeto é uma excelente forma de praticar os fundamentos de **React** e **Next.js**, além de desenvolver habilidades essenciais para aplicações web modernas.

Ao final, você terá uma aplicação funcional que demonstra conceitos importantes como:

* Gerenciamento de estado
* Componentização
* Persistência de dados
* Organização de código

---

⭐ Projeto ideal para iniciantes que estão construindo um **portfólio de desenvolvimento front-end**.
