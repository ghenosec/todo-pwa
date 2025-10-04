const STORAGE_KEY = 'todo-pwa-tasks'

interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

export function loadTodos(): Todo[] {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Erro ao carregar tarefas do localStorage:', error)
    return []
  }
}

export function saveTodos(todos: Todo[]) {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch (error) {
    console.error('Erro ao salvar tarefas no localStorage:', error)
  }
}

export function clearTodos() {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Erro ao limpar tarefas do localStorage:', error)
  }
}