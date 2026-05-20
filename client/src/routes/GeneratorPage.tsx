import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { generateExtension } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import { useNavigate } from 'react-router-dom';

const templates = [
  { key: '', label: 'No template — custom instruction' },
  { key: 'Create a dark mode extension for every webpage.', label: 'Dark mode injector' },
  { key: 'Build a Chrome extension that removes banner ads and overlays from websites.', label: 'Ad blocker template' },
  { key: 'Generate a CSS injector extension that applies custom styles to every page.', label: 'CSS injector template' },
  { key: 'Create a Chrome extension that automatically applies a black/blue night theme to every website.', label: 'Cyberpunk dark mode' },
  { key: 'Build a productivity assistant extension with a quick toggle button and lightweight popup controls.', label: 'Productivity assistant' },
  { key: 'Generate a context menu extension that saves selected text and URLs for quick access later.', label: 'Context menu saver' },
];

function GeneratorPage() {
  const [prompt, setPrompt] = useState('Create a Chrome extension that changes every webpage background to black');
  const [template, setTemplate] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('Describe the extension you want in natural language.');
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('extensio_prompt_history');
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  }, []);

  const addPromptToHistory = (value: string) => {
    const nextHistory = [value, ...(history.filter((item) => item !== value))].slice(0, 6);
    setHistory(nextHistory);
    localStorage.setItem('extensio_prompt_history', JSON.stringify(nextHistory));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage('Contacting AI generator...');

    try {
      const result = await generateExtension(prompt, template);
      addPromptToHistory(prompt);
      navigate(`/extensions/${result.id}`);
    } catch (error: any) {
      setMessage(error?.message || 'Unable to generate extension.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-cyan-500/10 bg-[#07111a] p-8 shadow-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/70">Generator</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Build a Chrome extension with AI.</h2>
            <p className="mt-3 max-w-2xl text-cyan-100/80">Write your idea in plain English and Extensio.ai creates a complete Manifest V3 extension, packages it, and prepares a download.</p>
          </div>
          <div className="rounded-3xl bg-[#02101d] px-5 py-4 text-cyan-200 shadow-glow">
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-300/70">Tip</p>
            <p className="mt-2 text-sm">Try: “Create a Chrome extension that changes every webpage background to black.”</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="grid gap-4 md:grid-cols-[1fr_220px]">
            <textarea
              rows={7}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              className="min-h-[180px] w-full rounded-3xl border border-cyan-500/10 bg-[#04101c] p-5 text-base text-white outline-none transition focus:border-cyan-400/80"
              placeholder="Describe the Chrome extension you want..."
            />
            <div className="space-y-4 rounded-3xl border border-cyan-500/10 bg-[#031119] p-5 shadow-glow">
              <label className="text-sm font-semibold text-cyan-100">Template library</label>
              <select
                value={template}
                onChange={(event) => setTemplate(event.target.value)}
                className="w-full rounded-2xl border border-cyan-500/20 bg-[#04101c] px-4 py-3 text-sm text-white outline-none"
              >
                {templates.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
              <p className="text-sm text-cyan-100/70">Choose a starter template to augment your prompt and speed up generation.</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-cyan-100/70">{message}</div>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-surface transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? <LoadingSpinner /> : <><Sparkles size={18} /> Generate Extension</>}
            </button>
          </div>
        </form>

        {history.length > 0 && (
          <div className="mt-6 rounded-3xl border border-cyan-500/10 bg-[#031119] p-5 shadow-glow">
            <p className="text-sm font-semibold text-cyan-100">Prompt history</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {history.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setPrompt(entry)}
                  className="rounded-2xl bg-cyan-500/10 px-3 py-2 text-sm text-cyan-100 transition hover:bg-cyan-500/20"
                >
                  {entry.length > 42 ? `${entry.slice(0, 42)}…` : entry}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-cyan-500/10 bg-[#06131f] p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/70">Fast Build</p>
          <p className="mt-4 text-lg font-semibold">Manifest V3 ready</p>
          <p className="mt-3 text-cyan-100/80">Every generated extension includes a valid Chrome manifest, content script, popup interface, and styles.</p>
        </div>
        <div className="rounded-3xl border border-cyan-500/10 bg-[#06131f] p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/70">Dashboard</p>
          <p className="mt-4 text-lg font-semibold">Track history</p>
          <p className="mt-3 text-cyan-100/80">Search generated projects, rebuild old extensions, and download ZIP packages with one click.</p>
        </div>
        <div className="rounded-3xl border border-cyan-500/10 bg-[#06131f] p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/70">Security</p>
          <p className="mt-4 text-lg font-semibold">Syntax validated</p>
          <p className="mt-3 text-cyan-100/80">The backend validates manifest schema and JavaScript syntax before packaging your extension.</p>
        </div>
      </section>
    </div>
  );
}

export default GeneratorPage;
