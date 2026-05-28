const LoadingScreen = () => (
  <div className="min-h-screen bg-dark-900 flex items-center justify-center">
    <div className="text-center">
      <div className="relative w-16 h-16 mx-auto mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-brand-500/20 animate-pulse" />
        <div className="absolute inset-0 rounded-full border-t-2 border-brand-500 animate-spin" />
        <div className="absolute inset-3 rounded-full bg-brand-600/20 flex items-center justify-center">
          <span className="text-2xl">⚡</span>
        </div>
      </div>
      <p className="text-gray-400 font-display text-sm tracking-widest uppercase">SuperPrep</p>
    </div>
  </div>
);

export default LoadingScreen;
