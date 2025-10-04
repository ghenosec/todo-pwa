'use client'

import { useState } from 'react'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import { useTodos } from '../hooks/useTodos'

export default function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos()
  const [filter, setFilter] = useState('all') 

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodosCount = todos.filter(todo => !todo.completed).length
  const completedTodosCount = todos.filter(todo => todo.completed).length

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <TodoForm onAddTodo={addTodo} />
      

      {todos.length > 0 && (
        <div className="flex flex-wrap gap-2 my-6 p-4 bg-gray-50 rounded-lg">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-primary text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Todas ({todos.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              filter === 'active' 
                ? 'bg-orange-500 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Pendentes ({activeTodosCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              filter === 'completed' 
                ? 'bg-green-500 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Concluídas ({completedTodosCount})
          </button>
        </div>
      )}

      <TodoList 
        todos={filteredTodos}
        onToggleTodo={toggleTodo}
        onDeleteTodo={deleteTodo}
      />

      {completedTodosCount > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={clearCompleted}
            className="btn-secondary text-sm"
          >
            Limpar Concluídas ({completedTodosCount})
          </button>
        </div>
      )}

      {todos.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <div className="text-6xl mb-4">😎</div>
          <p className="text-lg">Nenhuma tarefa ainda!</p>
          <p className="text-sm">Adicione sua primeira tarefa acima.</p>
        </div>
      )}
    </div>
  )
}