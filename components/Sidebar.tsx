import Link from 'next/link'
import { Home, BarChart2, Settings } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="sidebar p-4">
      <div className="mb-6 text-xl font-semibold">Iiy Dashboard</div>
      <nav className="space-y-2">
        <Link href="/">
          <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-50">
            <Home size={18} /> Home
          </a>
        </Link>
        <Link href="/charts">
          <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-50">
            <BarChart2 size={18} /> Charts
          </a>
        </Link>
        <Link href="/settings">
          <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-50">
            <Settings size={18} /> Settings
          </a>
        </Link>
      </nav>
    </aside>
  )
}
