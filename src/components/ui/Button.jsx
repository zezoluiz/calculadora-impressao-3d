import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  isDarkMode = false, 
  isLoading = false,
  disabled = false,
  'aria-label': ariaLabel 
}) => {
  const baseStyles = 'px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors duration-200 flex items-center justify-center gap-2';

  const variants = {
    primary: isDarkMode 
      ? 'bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed' 
      : 'bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed',
    secondary: isDarkMode 
      ? 'bg-slate-700 text-slate-200 hover:bg-slate-600 disabled:bg-slate-800/50 disabled:text-slate-500 disabled:cursor-not-allowed' 
      : 'bg-slate-200 text-slate-800 hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed',
    danger: isDarkMode 
      ? 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-900/50 disabled:cursor-not-allowed' 
      : 'bg-red-500 text-white hover:bg-red-600 disabled:bg-red-400 disabled:cursor-not-allowed',
  };

  const isDisabled = isLoading || disabled;

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      aria-label={ariaLabel}
      disabled={isDisabled}
    >
      {isLoading && <Loader2 size={18} className="animate-spin" />}
      {children}
    </button>
  );
};

export default Button;