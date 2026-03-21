import React from 'react';

const Card = ({ children, className = '', isDarkMode = false }) => {
  return (
    <div className={`${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} rounded-xl shadow-sm border ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '', isDarkMode = false }) => {
  return (
    <div className={`p-4 ${isDarkMode ? 'border-slate-700' : 'border-slate-100'} border-b ${className}`}>
      {children}
    </div>
  );
};

export const CardContent = ({ children, className = '' }) => {
  return (
    <div className={`p-4 ${className}`}>
      {children}
    </div>
  );
};

export default Card;