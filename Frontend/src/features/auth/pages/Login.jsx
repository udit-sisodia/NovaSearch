import { useState } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "../hooks/useAuth"
import { useSelector } from "react-redux"
import { Navigate } from "react-router"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const user=useSelector(state=>state.auth.user)
  const loading=useSelector(state=>state.auth.loading)

  const {handleLogin}=useAuth()
  

  const navigate=useNavigate()

  const handleSubmitForm = async (event) => {
    event.preventDefault()

    const payload={
      email,
      password
    }

    await handleLogin(payload)
    navigate("/")

    setEmail("")
    setPassword("")
  }

    if(!loading && user){
     return <Navigate to="/" replace/>
  }


  return (
    <div className="min-h-screen bg-[#050508] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-5 py-10">
        <div className="rounded-[1.25rem] border border-white/10 bg-[#0d0d12]/90 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#31b8c6]">NovaSearch</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-400">
              Sign in to continue with your NovaSearch account.
            </p>
          </div>

          <form onSubmit={handleSubmitForm} className="space-y-6">
            <div className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5">
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-[#101013] px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-[#31b8c6] focus:outline-none focus:ring-2 focus:ring-[#31b8c6]/20"
                  placeholder="you@example.com"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-[#101013] px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-[#31b8c6] focus:outline-none focus:ring-2 focus:ring-[#31b8c6]/20"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#31b8c6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#31b8c6]/25 transition hover:brightness-110"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-slate-400">
            Don&apos;t have an account?{' '}
            <a
              href="/register"
              className="font-semibold text-[#31b8c6] transition hover:text-white"
            >
              Create one
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
