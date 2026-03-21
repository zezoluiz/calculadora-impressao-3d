import React from 'react';

const Tooltip = ({ text, children }) => {
  return (
    <div className="relative flex items-center">
      {children}
      <div className="absolute left-0 w-max max-w-xs p-2 ml-8 text-sm text-white bg-slate-800 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
