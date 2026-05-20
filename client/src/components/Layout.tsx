import { NavLink } from 'react-router-dom';
import { Cpu, Sparkles } from 'lucide-react';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-white">
      <header className="border-b border-border bg-[#06111d] px-6 py-5 shadow-glow backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-500/10 p-2 text-cyan-300 shadow-glow">
              <Cpu size={20} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/70">Extensio.ai</p>
              <h1 className="text-xl font-semibold tracking-tight">Chrome Extension AI Studio</h1>
            </div>
          </div>
          <nav className="flex items-center gap-4 text-sm text-cyan-100/80">
            <NavLink
              to="/generate"
              className={({ isActive }) =>
                `rounded-2xl px-4 py-2 transition ${isActive ? 'bg-cyan-500/15 text-cyan-100' : 'hover:bg-cyan-500/10'}`
              }
            >
              Generate
            </NavLink>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `rounded-2xl px-4 py-2 transition ${isActive ? 'bg-cyan-500/15 text-cyan-100' : 'hover:bg-cyan-500/10'}`
              }
            >
              Dashboard
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>

      <footer className="border-t border-border px-6 py-6 text-center text-sm text-cyan-100/60">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-cyan-100/60">
          <Sparkles size={16} />
          <span>AI-powered Chrome extension generation in Manifest V3.</span>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
