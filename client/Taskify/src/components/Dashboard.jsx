// src/components/Dashboard.jsx
import React, { useEffect, useState } from 'react'
import { fetchTasks, createTask, deleteTask, updateTask } from '../apiCalls/taskCalls'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('all')

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [taskCategory, setTaskCategory] = useState('work')

  // Fetch tasks on mount and when category changes
  useEffect(() => {
    let ignore = false
    async function load() {
      try {
        setLoading(true)
        setError('')
        const cat = category === 'all' ? '' : category
        const data = await fetchTasks(cat)
        if (!ignore) setTasks(Array.isArray(data) ? data : [])
      } catch (err) {
        if (!ignore) setError(err?.response?.data?.message || err.message || 'Failed to load tasks')
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    load()
    return () => {
      ignore = true
    }
  }, [category])

  // Derived categories
  const defaultCategories = ['all', 'work', 'personal', 'learning']
  const dynamicCategories = Array.from(new Set(tasks.map(t => t?.category).filter(Boolean))).filter(
    (c) => !defaultCategories.includes(c)
  )
  const categories = [...defaultCategories, ...dynamicCategories]

  function resetForm() {
    setTitle('')
    setDescription('')
    setTaskCategory('work')
    setEditingTask(null)
  }
  function openCreateModal() {
    resetForm()
    setIsModalOpen(true)
  }
  function openEditModal(task) {
    setEditingTask(task)
    setTitle(task?.title || '')
    setDescription(task?.description || '')
    setTaskCategory(task?.category || 'work')
    setIsModalOpen(true)
  }
  function closeModal() {
    setIsModalOpen(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setError('')
      if (editingTask) {
        await updateTask(editingTask.id, {
          title,
          description,
          category: taskCategory,
        })
      } else {
        await createTask({
          title,
          description,
          category: taskCategory,
        })
      }
      closeModal()
      resetForm()
      const cat = category === 'all' ? '' : category
      const data = await fetchTasks(cat)
      setTasks(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to save task')
    }
  }

  async function handleToggleDone(task) {
    try {
      setError('')
      await updateTask(task.id, { isDone: !task.isDone })
      const cat = category === 'all' ? '' : category
      const data = await fetchTasks(cat)
      setTasks(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to update task')
    }
  }

  async function handleDelete(task) {
    try {
      setError('')
      await deleteTask(task.id)
      const cat = category === 'all' ? '' : category
      const data = await fetchTasks(cat)
      setTasks(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to delete task')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/70 backdrop-blur dark:border-slate-800/70 dark:bg-slate-900/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-600/30" />
            <h1 className="text-lg font-semibold tracking-tight">Taskify</h1>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className="hidden rounded-md px-3 py-1.5 text-sm hover:bg-slate-100 dark:hover:bg-slate-800 sm:inline-block">
              Home
            </a>
            <a
              href="/login"
              className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white hover:opacity-90 dark:bg-white dark:text-slate-900"
            >
              Login
            </a>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Heading and Add */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">View, filter, and manage tasks by category.</p>
          </div>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:opacity-95"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
            </svg>
            Add task
          </button>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={[
                'rounded-full border px-3 py-1.5 text-sm transition',
                category === c
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white/70 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>

        {/* Error */}
        {error ? (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-300">
            {error}
          </div>
        ) : null}

        {/* List */}
        <div className="mt-6">
          {loading ? (
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
              Loading tasks...
            </div>
          ) : tasks.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 text-sm text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300">
              No tasks found in this category. Try adding a new one.
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tasks.map((t) => (
                <li
                  key={t.id}
                  className="group rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={[
                            'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
                            badgeClass(t.category),
                          ].join(' ')}
                        >
                          {t.category || 'Uncategorized'}
                        </span>
                        {t.isDone ? (
                          <span className="inline-flex items-center rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-500/30 dark:text-emerald-300">
                            Done
                          </span>
                        ) : null}
                      </div>
                      <h3 className={`mt-2 truncate text-base font-semibold ${t.isDone ? 'line-through opacity-70' : ''}`}>
                        {t.title}
                      </h3>
                      {t.description ? (
                        <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{t.description}</p>
                      ) : null}
                    </div>

                    <input
                      type="checkbox"
                      checked={!!t.isDone}
                      onChange={() => handleToggleDone(t)}
                      className="mt-1 h-5 w-5 cursor-pointer rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 dark:border-slate-700"
                      title="Mark as done"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <button
                      onClick={() => openEditModal(t)}
                      className="rounded-md border border-slate-200 bg-white/70 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:bg-slate-800"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(t)}
                      className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{editingTask ? 'Edit task' : 'Add task'}</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {editingTask ? 'Update the details and save.' : 'Fill the form to create a new task.'}
                </p>
              </div>
              <button
                onClick={() => {
                  closeModal()
                }}
                className="rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="title" className="mb-1 block text-sm font-medium">Title</label>
                <input
                  id="title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900/60"
                  placeholder="Finish report"
                />
              </div>

              <div>
                <label htmlFor="description" className="mb-1 block text-sm font-medium">Description</label>
                <textarea
                  id="description"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900/60"
                  placeholder="Notes, checklist, links…"
                />
              </div>

              <div>
                <label htmlFor="category" className="mb-1 block text-sm font-medium">Category</label>
                <select
                  id="category"
                  value={taskCategory}
                  onChange={(e) => setTaskCategory(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900/60"
                >
                  {['work', 'personal', 'learning', ...dynamicCategories].map((c) => (
                    <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-md border border-slate-200 bg-white/70 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90 dark:bg-white dark:text-slate-900"
                >
                  {editingTask ? 'Save changes' : 'Create task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function badgeClass(cat) {
  switch (cat) {
    case 'work':
      return 'bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-300 dark:ring-indigo-800'
    case 'personal':
      return 'bg-pink-50 text-pink-700 ring-pink-200 dark:bg-pink-900/20 dark:text-pink-300 dark:ring-pink-800'
    case 'learning':
      return 'bg-cyan-50 text-cyan-700 ring-cyan-200 dark:bg-cyan-900/20 dark:text-cyan-300 dark:ring-cyan-800'
    default:
      return 'bg-slate-100 text-slate-700 ring-slate-300 dark:bg-slate-800/40 dark:text-slate-200 dark:ring-slate-700'
  }
}
