function StatusBadge({ status }: { status: string }) {
  const classes = status === 'READY' ? 'bg-cyan-500/12 text-cyan-200' : 'bg-amber-500/10 text-amber-200';
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>{status}</span>;
}

export default StatusBadge;
