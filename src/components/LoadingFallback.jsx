export default function LoadingFallback() {
  return (
    <div className="w-full min-h-[400px] flex flex-col items-center justify-center space-y-4 text-zinc-400 font-mono">
      {/* Sci-Fi Spinner */}
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 border-4 border-cyan-500/10 rounded-full" />
        <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
        <div className="absolute w-8 h-8 border border-purple-500/30 rounded-full animate-[ping_2s_linear_infinite]" />
      </div>
      <p className="text-xs uppercase tracking-[0.3em] text-cyan-400/80 animate-pulse">
        Loading System Module...
      </p>
    </div>
  );
}
