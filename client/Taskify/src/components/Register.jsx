// src/components/Register.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signup, } from '../apiCalls/authCalls'
export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate()
    async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }
    // Prepare user data
    const userData = { name, email, password };
    try {
      const response = await signup(userData);
      if (response.status === 201) {
        // Signup successful, navigate to login page
        alert("Signup successful!");
        navigate('/dashboard');
      } else {
        console.error("Signup failed with status:", response.status);
      }
      // Reset form fields
      setName('');
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error("Error during signup:", error);
    }
  }

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex items-center justify-center px-4">
      {/* Decorative gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-emerald-400 via-sky-400 to-indigo-500 opacity-30 blur-3xl dark:opacity-20" />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-600/30" />
          <h1 onClick={()=>navigate('/')} className="text-2xl font-bold tracking-tight">Taskify</h1>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/40">
          <h2 className="text-xl font-semibold">Create your account</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Start organizing tasks by category in minutes.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900/60"
                placeholder="Alice"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900/60"
                placeholder="alice@test.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 pr-10 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900/60"
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-2 my-auto h-8 rounded-md px-2 text-xs text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

           

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
              onClick={handleSubmit}
            >
            Create Account
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-slate-600 dark:text-slate-300">
            Already have an account?{' '}
            <a href="/login" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">Sign in</a>
          </div>
        </div>
      </div>
    </div>
  )
}
