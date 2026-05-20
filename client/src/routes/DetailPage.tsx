import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, RefreshCw } from 'lucide-react';
import { fetchExtensionById, rebuildExtension } from '../api';
import StatusBadge from '../components/StatusBadge';
import FileTabs from '../components/FileTabs';
import { ExtensionRecord } from '../types';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [extension, setExtension] = useState<ExtensionRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRebuilding, setIsRebuilding] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchExtensionById(id)
      .then(setExtension)
      .finally(() => setLoading(false));
  }, [id]);

  const handleRebuild = async () => {
    if (!id) return;
    setIsRebuilding(true);
    await rebuildExtension(id);
    const refreshed = await fetchExtensionById(id);
    setExtension(refreshed);
    setIsRebuilding(false);
  };

  if (loading || !extension) {
    return <div className="rounded-3xl border border-cyan-500/10 bg-[#04101c] p-8 text-center text-cyan-100/80">Loading extension details...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[32px] border border-cyan-500/10 bg-[#07131c] p-6 shadow-glow md:flex-row md:items-center md:justify-between">
        <div>
          <button onClick={() => navigate(-1)} className="mb-3 inline-flex items-center gap-2 text-sm text-cyan-100/80 hover:text-cyan-200">
            <ArrowLeft size={16} /> Back to dashboard
          </button>
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/70">Extension</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">{extension.name}</h2>
            </div>
            <StatusBadge status={extension.status} />
          </div>
          <p className="mt-3 max-w-2xl text-cyan-100/80">{extension.prompt}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`/api/extensions/${extension._id}/download`}
            className="inline-flex items-center gap-2 rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-surface transition hover:bg-cyan-400"
          >
            <Download size={16} /> Download ZIP
          </a>
          <button
            type="button"
            onClick={handleRebuild}
            disabled={isRebuilding}
            className="inline-flex items-center gap-2 rounded-3xl bg-[#0a1a23] px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={16} /> {isRebuilding ? 'Rebuilding...' : 'Rebuild'}
          </button>
        </div>
      </div>

      <div className="rounded-[32px] border border-cyan-500/10 bg-[#06131f] p-6 shadow-glow">
        <h3 className="text-lg font-semibold text-white">Generated files</h3>
        <p className="mt-2 text-sm text-cyan-100/70">Preview each generated extension file with syntax highlighting.</p>
        <div className="mt-6">
          <FileTabs files={extension.files} />
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
