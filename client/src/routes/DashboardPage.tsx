import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Trash2, RefreshCw, Download } from 'lucide-react';
import { fetchExtensions, deleteExtension, rebuildExtension } from '../api';
import { ExtensionRecord } from '../types';

function DashboardPage() {
  const [extensions, setExtensions] = useState<ExtensionRecord[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const loadExtensions = async (search?: string) => {
    setLoading(true);
    try {
      const result = await fetchExtensions(search);
      setExtensions(result);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExtensions();
  }, []);

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    await loadExtensions(query);
  };

  const handleDelete = async (id: string) => {
    await deleteExtension(id);
    setExtensions((current) => current.filter((item) => item._id !== id));
  };

  const handleRebuild = async (id: string) => {
    await rebuildExtension(id);
    await loadExtensions(query);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-cyan-500/10 bg-[#07131c] p-6 shadow-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/70">Dashboard</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Your generated extension history</h2>
          </div>
          <form onSubmit={handleSearch} className="flex flex-1 items-center gap-3 rounded-3xl border border-cyan-500/10 bg-[#04111c] px-4 py-3 shadow-glow md:max-w-sm">
            <Search size={16} className="text-cyan-300/80" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or prompt"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-cyan-100/40"
            />
          </form>
        </div>
      </div>

      <div className="rounded-[32px] border border-cyan-500/10 bg-[#06121e] p-4 shadow-glow">
        <div className="grid gap-4">
          {loading ? (
            <div className="rounded-3xl border border-cyan-500/10 bg-[#04101c] p-8 text-center text-cyan-100/80">Loading extensions...</div>
          ) : extensions.length === 0 ? (
            <div className="rounded-3xl border border-cyan-500/10 bg-[#04101c] p-8 text-center text-cyan-100/80">No generated extensions yet.</div>
          ) : (
            extensions.map((extension) => (
              <div key={extension._id} className="rounded-3xl border border-cyan-500/10 bg-[#031019] p-5 shadow-glow transition hover:-translate-y-0.5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <Link to={`/extensions/${extension._id}`} className="text-xl font-semibold text-cyan-100 hover:text-cyan-200">
                      {extension.name}
                    </Link>
                    <p className="mt-2 text-sm text-cyan-100/70">{extension.prompt}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-cyan-100/80">
                    <span className={`rounded-full px-3 py-1 ${extension.status === 'READY' ? 'bg-cyan-500/15 text-cyan-100' : 'bg-amber-500/15 text-amber-200'}`}>
                      {extension.status}
                    </span>
                    <span>{new Date(extension.createdAt).toLocaleString()}</span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={`/api/extensions/${extension._id}/download`}
                    className="inline-flex items-center gap-2 rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-500/20"
                  >
                    <Download size={16} /> Download ZIP
                  </a>
                  <button
                    type="button"
                    onClick={() => handleRebuild(extension._id)}
                    className="inline-flex items-center gap-2 rounded-3xl bg-[#0a1a23] px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-500/10"
                  >
                    <RefreshCw size={16} /> Rebuild
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(extension._id)}
                    className="inline-flex items-center gap-2 rounded-3xl bg-[#170a1a] px-4 py-2 text-sm text-rose-300 transition hover:bg-rose-500/10"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
