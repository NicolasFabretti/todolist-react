'use client';
import { useState } from 'react';

export function Teste() {
  const [valor, setValor] = useState('');
  const [lista, setLista] = useState<string[]>([]);

  function adicionar() {
    if (!valor.trim()) return;

    setLista((prev) => [...prev, valor]);
    setValor('');
  }

  /* 🧠 Diferença principal

🔹 onSubmit:
Evento de formulário

dispara quando o formulário é enviado
Enter já funciona automaticamente
botão type="submit" também dispara

<form onSubmit={...}>
o navegador pega automaticamente o evento de submit, nao precisa fazer condicao com o Enter
/> 

🔹 onKeyDown:
Evento de teclado

dispara quando qualquer tecla é pressionada
você decide o que fazer

onKeyDown={(e) => {
  if (e.key === "Enter") {
    adicionar();
  }
    já aqui precisamos condicionar o Enter
}}
    
*/
  return (
    <div>
      <form // com form e onSubmit (precisa ser form)
        onSubmit={(e) => {
          e.preventDefault(); // evita reload
          adicionar();
        }}
      >
        <input
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="digite aqui"
          className="border"
        />

        <button type="submit" disabled={!valor.trim()}>
          Adicionar
        </button>

        {lista.map((item, i) => (
          <p key={i}>{item}</p>
        ))}
      </form>

      <div>
        <input // com o onKeyDown
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              adicionar();
            }
          }}
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="digite aqui"
          className="border"
        />
      </div>
    </div>
  );
}

/*🔥 Quando usar cada um
✅ Use onSubmit (90% dos casos) quando:
formulários
login
cadastro
todo list (seu caso)

🧠 Use onKeyDown quando:
atalhos (ex: Ctrl + S)
detectar várias teclas
jogos / interação avançada*/
