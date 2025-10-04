'use client'

import { useState } from 'react'

export default function TodoForm({ onAddTodo }: { onAddTodo: (text: string) => void }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onAddTodo(inputValue.trim())
      setInputValue('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Adicione uma nova tarefa..."
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        autoFocus
      />
      <button
        type="submit"
        disabled={!inputValue.trim()}
        className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Adicionar
      </button>
    </form>
  )
}