'use client'

import TodoApp from '../components/TodoApp'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-center mb-8 text-primary">
        📝 Todo List
      </h1>
      <TodoApp />
    </div>
  )
}