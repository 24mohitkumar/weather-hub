import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message = "City not found" }) => {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      <div className="relative mb-4">
        <div className="absolute inset-0 bg-red-400/20 rounded-full blur-xl animate-pulse"></div>
        <AlertCircle className="w-20 h-20 text-red-400 relative" />
      </div>
      
      <p className="text-white font-bold text-2xl mb-3">Oops!</p>
      <p className="text-white/70 text-center text-lg mb-4 max-w-xs">{message}</p>
      <p className="text-white/50 text-sm mb-6">Try searching for another city</p>
      
      <button
        onClick={handleRefresh}
        className="px-6 py-3 glass rounded-xl text-white/80 hover:text-white font-medium transition-all hover:bg-white/25 flex items-center gap-2 active:scale-95"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    </div>
  );
};

export default ErrorMessage;
