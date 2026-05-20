import { useEffect, useState } from 'react';
import MonacoEditor from '@monaco-editor/react';

const fileLabels: Record<string, string> = {
  'manifest.json': 'Manifest',
  'content.js': 'Content Script',
  'popup.html': 'Popup HTML',
  'popup.js': 'Popup Script',
  'styles.css': 'Styles',
};

function FileTabs({ files }: { files: Record<string, string> }) {
  const fileKeys = Object.keys(files);
  const [activeFile, setActiveFile] = useState<string>(fileKeys[0] || 'manifest.json');

  useEffect(() => {
    if (fileKeys.length > 0) {
      setActiveFile(fileKeys[0]);
    }
  }, [files]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 rounded-3xl border border-cyan-500/10 bg-[#05111a] p-3 shadow-glow">
        {fileKeys.map((filename) => (
          <button
            key={filename}
            type="button"
            onClick={() => setActiveFile(filename)}
            className={`rounded-2xl px-4 py-2 text-sm transition ${filename === activeFile ? 'bg-cyan-500/20 text-cyan-100' : 'text-cyan-100/70 hover:bg-cyan-500/10'}`}
          >
            {fileLabels[filename] || filename}
          </button>
        ))}
      </div>
      <div className="rounded-3xl border border-cyan-500/10 bg-[#031018] p-2 shadow-glow">
        <MonacoEditor
          key={activeFile}
          height="520"
          defaultLanguage={activeFile.endsWith('.json') ? 'json' : activeFile.endsWith('.css') ? 'css' : 'javascript'}
          defaultValue={files[activeFile]}
          options={{ readOnly: true, minimap: { enabled: false }, fontSize: 14 }}
        />
      </div>
    </div>
  );
}

export default FileTabs;
