const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      <div className="relative mb-6">
        {/* Outer rotating ring */}
        <div className="w-20 h-20 rounded-full border-4 border-white/10"></div>
        {/* Middle rotating ring */}
        <div className="absolute top-2 left-2 w-16 h-16 rounded-full border-4 border-transparent border-t-white/50 border-r-white/50 animate-spin" style={{ animationDuration: '1.5s' }}></div>
        {/* Inner spinning element */}
        <div className="absolute top-6 left-6 w-8 h-8 rounded-full border-3 border-transparent border-t-white animate-spin" style={{ animationDuration: '0.8s' }}></div>
      </div>
      
      <p className="text-white/70 text-lg font-medium mt-2">Loading weather...</p>
      <p className="text-white/40 text-sm mt-2">please wait</p>
      
      {/* Animated dots */}
      <div className="flex gap-2 mt-4">
        <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
