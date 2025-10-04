'use client'

interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className={`flex items-center gap-3 p-4 rounded-lg border transition-all duration-200 ${
      todo.completed 
        ? 'bg-gray-50 border-gray-200' 
        : 'bg-white border-gray-300 hover:border-primary'
    }`}>
      <label className="flex items-center cursor-pointer flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-primary rounded focus:ring-primary focus:ring-2 transition-colors"
        />
        <span className={`ml-3 text-lg select-none transition-all duration-200 ${
          todo.completed 
            ? 'line-through text-gray-500' 
            : 'text-gray-800'
        }`}>
          {todo.text}
        </span>
      </label>
      
      <button
        onClick={() => onDelete(todo.id)}
        className="btn-danger text-xs flex items-center gap-1 opacity-75 hover:opacity-100"
        title="Excluir tarefa"
      >
        <span>🗑️</span>
        <span className="hidden sm:inline">Excluir</span>
      </button>
    </div>
  )
}