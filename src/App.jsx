import { useMemo, useState } from 'react'
import './App.css'

const initialTodos = [
  { id: 1, text: 'Create GitHub repo', done: true },
  { id: 2, text: 'Scaffold React app', done: true },
  { id: 3, text: 'Build todo UI', done: false },
]

function App() {
  const [todos, setTodos] = useState(initialTodos)
  const [input, setInput] = useState('')

  const remaining = useMemo(
    () => todos.filter((todo) => !todo.done).length,
    [todos],
  )

  function addTodo(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    setTodos((current) => [
      {
        id: Date.now(),
        text,
        done: false,
      },
      ...current,
    ])
    setInput('')
  }

  function toggleTodo(id) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  function removeTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  return (
    <main className="app-shell">
      <section className="todo-card">
        <p className="eyebrow">React Todo Test</p>
        <h1>Todo manager</h1>
        <p className="subtitle">A small React app for tracking tasks.</p>

        <form className="todo-form" onSubmit={addTodo}>
          <input
            type="text"
            placeholder="Add a task"
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <div className="todo-meta">
          <span>{remaining} remaining</span>
          <span>{todos.length} total</span>
        </div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.done ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>
              <button type="button" onClick={() => removeTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
