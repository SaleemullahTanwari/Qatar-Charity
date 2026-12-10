import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-100 text-center">
      <h1 className="text-8xl font-bold text-[#7b1e4a]">404</h1>
      <p className="text-xl text-slate-600">Page not found</p>
      <Link
        to="/"
        className="rounded-lg bg-gradient-to-b from-[#c42a5c] to-[#b0224f] px-6 py-3 font-semibold text-white"
      >
        Back to Home
      </Link>
    </div>
  )
}