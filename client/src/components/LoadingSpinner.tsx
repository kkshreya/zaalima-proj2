function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center gap-3 rounded-3xl border border-cyan-500/20 bg-[#07111a] px-5 py-4 text-cyan-200 shadow-glow">
      <div className="h-4 w-4 animate-spin rounded-full border border-t-cyan-300 border-white/10"></div>
      <span>Generating extension...</span>
    </div>
  );
}

export default LoadingSpinner;
