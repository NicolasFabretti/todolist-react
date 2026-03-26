'use client';
import '@/app/globals.css';
import { useState } from 'react';
import { useEffect } from 'react';

// ================= TYPES ================= TYPESCRIPT EM ACAO
interface Status {
  setFilter: (value: 'all' | 'completed' | 'incompleted') => void;
}
interface CreateTaskProps {
  input: string;
  setInput: (value: string) => void; //tipo void, passando setInput.
  addTask: () => void; //tipo void, passando AddList().
}
interface FindTaskProps {
  find: string;
  setFind: (value: string) => void;
}
type Task = {
  id: string;
  text: string;
  completed: boolean;
  createAt: string;
};

// ================= COMPONENTS =================

export function Container() {
  // ================= STATE =================
  const [inputValue, setInputValue] = useState('');
  const [find, setFind] = useState<string>('');
  const [list, setList] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');

    if (!saved) return [];

    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState<'all' | 'completed' | 'incompleted'>('all');

  //LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(list));
  }, [list]);

  // ================= DERIVED DATA =================
  const filteredList = list
    .filter((task) => {
      if (filter === 'completed') return task.completed;
      if (filter === 'incompleted') return !task.completed;
      return true;
    })
    .filter((task) => task.text.toLowerCase().includes(find.toLowerCase()));

  // ================= ACTIONS =================
  function AddList() {
    if (!inputValue.trim()) return;

    const newTask: Task = {
      /* 🔵 O que é crypto.randomUUID()? 👉 É uma função nativa do JavaScript (não é do TypeScript) Ela gera um ID único automático (UUID)
      🧠 O que é um UUID? UUID = Universally Unique Identifier
      👉 Um identificador praticamente impossível de repetir. Exemplo real:550e8400-e29b-41d4-a716-446655440000*/

      id: crypto.randomUUID(),
      text: inputValue,
      completed: false,
      createAt: new Date().toISOString(),
      /*👉 O que acontece:
      impede vazio
      cria nova tarefa
      adiciona na lista
      limpa input */
    };

    setList((prev) => [...prev, newTask]);
    setInputValue('');
  }

  //FUNCAO MARCAR CONCLUIDO TASK
  function toggleTask(id: string) {
    setList(
      (
        prev, //prev = valor anterior da lista
      ) =>
        prev.map(
          (
            task, //cada item da lista vira task
          ) => (task.id === id ? { ...task, completed: !task.completed } : task), // Se for a tarefa clicada, cria um NOVO objeto, se nao for, mantem task
        ),
    );
  }

  //FUNCAO DELETAR TASK
  function deleteTask(id: string) {
    setList((prev) => prev.filter((task) => task.id !== id));
  }

  //FUNCAO EDITAR TASK
  function editTask(id: string, newText: string) {
    setList((prev) => prev.map((task) => (task.id === id ? { ...task, text: newText } : task)));
  }

  // ================= RENDER =================
  return (
    <div className="container">
      <h1 className="text-5xl text-center ">Todo List</h1>
      {/* CREATE */}
      <CreateTask input={inputValue} setInput={setInputValue} addTask={AddList} />

      {/* FIND */}
      <Find find={find} setFind={setFind} />

      {/* FILTER */}
      <Filter setFilter={setFilter} />

      {/* LEFT (checkbox and task) */}
      <div className="mt-5">
        {filteredList.map((task) => (
          <p
            key={task.id}
            className="border flex items-center justify-between p-3 rounded-lg mt-3 text-white"
          >
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span
                className={`ml-2 transition-all ${
                  task.completed ? 'line-through text-gray-400' : ''
                }`}
              >
                {task.text}
              </span>
            </div>

            {/* RIGHT (Edit and Delete) */}
            <div className="flex gap-2">
              <span className="text-sm text-white mt-1.25 mr-2">
                {new Date(task.createAt).toLocaleString('pt-BR')}
              </span>
              <button
                onClick={() => {
                  const newText = prompt('Editar tarefa:', task.text);
                  if (newText) editTask(task.id, newText);
                }}
                className="text-white hover:underline cursor-pointer"
              >
                ✎
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-white text-[20px] hover:underline cursor-pointer"
              >
                X
              </button>
            </div>
          </p>
        ))}
      </div>
    </div>
  );
}

function CreateTask({ input, setInput, addTask }: CreateTaskProps) {
  return (
    //🔵 onSubmit 👉 Dispara quando o formulário é enviado
    //🔵 onChange 👉 Dispara toda vez que o valor do input muda

    <form //Em React, a regra é:🔥 Se o filho precisa usar algo do pai → você passa via props
      onSubmit={(e) => {
        e.preventDefault();
        addTask(); //passando props no container
      }}
    >
      <h2 className="text-2xl mb-3">Create:</h2>
      <div className="flex">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Create your task"
          className="w-full border p-2 rounded-2xl shrink"
          type="text"
        ></input>
        <button
          className="border rounded-2xl shrink-2 h-full w-100 py-3 ml-5 bg-white text-black font-extrabold border-none cursor-pointer"
          disabled={!input.trim()}
        >
          add task
        </button>
      </div>
    </form>
  );
}

function Find({ find, setFind }: FindTaskProps) {
  return (
    <div>
      <div>
        <h2 className="text-2xl mb-3 mt-5">Find:</h2>

        <input
          value={find}
          onChange={(e) => setFind(e.target.value)}
          placeholder="Find your task"
          className="w-full border mb-5 p-2 rounded-2xl py-3"
          type="text"
        />
      </div>
    </div>
  );
}

function Filter(props: Status) {
  return (
    <div className="w-full mt-5">
      <h1 className="text-2xl">Filter:</h1>
      <div className="flex">
        <div>
          <label>Status:</label>
          <p></p>
          <select
            className="w-50 font-medium text-black bg-white"
            onChange={(e) => props.setFilter(e.target.value as 'all' | 'completed' | 'incompleted')}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="incompleted">Incompleted</option>
          </select>
        </div>
      </div>
    </div>
  );
}
