// src/components/landingPage.jsx
import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Decorative gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 opacity-30 blur-3xl dark:opacity-20" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-emerald-400 via-sky-400 to-indigo-500 opacity-25 blur-3xl dark:opacity-15" />

      {/* Header */}
      <header className="relative z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-600/30" />
            <span className="text-xl font-semibold tracking-tight">Taskify</span>
          </div>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link to="/login" className="rounded-md px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90 dark:bg-white dark:text-slate-900"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-8 md:pt-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              New: Categorize tasks effortlessly
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Organize tasks by{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                category
              </span>{" "}
              and finish more, faster.
            </h1>

            <p className="mt-5 max-w-xl text-base text-slate-600 dark:text-slate-300">
              A clean, fast task manager for focused work. Add tasks, group by categories, check them off, and keep momentum without clutter.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:opacity-95"
              >
                Create free account
                <svg className="h-4 w-4 transition group-hover:translate-x-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M5 10a1 1 0 011-1h6.586l-2.293-2.293A1 1 0 0111.707 5.293l4 4a1 1 0 010 1.414l-4 4A1 1 0 0110.293 13.293L12.586 11H6a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-900 backdrop-blur hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/40 dark:text-white dark:hover:bg-slate-800"
              >
                I already have an account
              </Link>
            </div>

            {/* Social proof / badges */}
            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 12l2 2 4-4 1.5 1.5L11 16l-3.5-3.5L9 12z" />
                </svg>
                No ads, no clutter
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-indigo-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 3l4 8H8l4-8zm0 18l-4-8h8l-4 8z" />
                </svg>
                Category filters
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-fuchsia-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 12l18-9-9 18-2-7-7-2z" />
                </svg>
                One-tap done
              </div>
            </div>
          </div>

          {/* Visual Preview */}
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-2xl" aria-hidden="true" />
            <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-2xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/40">
              {/* Mock task card */}
              <div className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-indigo-600">Work</p>
                    <h3 className="mt-1 text-lg font-semibold">Finish project report</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Compile the weekly metrics and export as PDF.</p>
                  </div>
                  <button className="ms-2 rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-500/30 hover:bg-emerald-500/15 dark:text-emerald-300">
                    Mark done
                  </button>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-pink-600">Personal</p>
                    <h3 className="mt-1 text-lg font-semibold">Buy groceries</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Milk, eggs, bread, and fruits.</p>
                  </div>
                  <span className="ms-2 rounded-lg bg-slate-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
                    Add
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-cyan-600">Learning</p>
                    <h3 className="mt-1 text-lg font-semibold">Study React patterns</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Hooks, context, and performance tips.</p>
                  </div>
                  <span className="ms-2 rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
                    In progress
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Everything needed to stay on track</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Categorize, prioritize, and complete tasks with a clean interface designed for speed and clarity.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="group rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-lg backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:ring-indigo-800">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4 6h16v2H4V6zm0 10h10v2H4v-2zm0-5h16v2H4v-2z" />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold">Categories & filters</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Group tasks by work, personal, learning, and more, then filter instantly to focus only on what matters now.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-lg backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-fuchsia-50 text-fuchsia-600 ring-1 ring-inset ring-fuchsia-200 dark:bg-fuchsia-900/30 dark:text-fuchsia-300 dark:ring-fuchsia-800">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3H5a2 2 0 00-2 2v2h18V5a2 2 0 00-2-2zM3 19a2 2 0 002 2h14a2 2 0 002-2V9H3v10zm8-7h2v6h-2v-6z" />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold">Fast task input</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Add tasks in seconds with a streamlined form and smart defaults, so nothing gets in the way of doing.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-lg backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 ring-1 ring-inset ring-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-300 dark:ring-cyan-800">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 12l2 2 4-4 1.5 1.5L11 16l-3.5-3.5L9 12z" />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold">One-tap completion</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Check tasks off with a single click and keep momentum with subtle animations and clean visual feedback.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/70 bg-white/60 backdrop-blur dark:border-slate-800/70 dark:bg-slate-900/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 sm:flex-row">
          <p className="text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Taskify. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs">
            <a href="#" className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">Terms</a>
            <a href="#" className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
