import React, { useState } from 'react';
import Tooltip from './Tooltip';
import { HelpCircle } from 'lucide-react';

const Input = ({ label, name, value, onChange, prefix, suffix, helper, compact, highlight, isDarkMode = false, tooltip, className = '', type = 'number' }) => {
  const inputId = `input-${name}`;
  const helperId = helper ? `${name}-helper` : undefined;
  const [isValid, setIsValid] = useState(true);

  const handleBlur = (e) => {
    const { value } = e.target;
    if (type === 'number' && parseFloat(value) < 0) {
      setIsValid(false);
    } else {
      setIsValid(true);
    }
  };

  return (
    <div className="group">
      <div className="flex items-center gap-2">
        <label 
          htmlFor={inputId}
          className={`block text-sm font-bold uppercase tracking-wider mb-2 transition-colors cursor-pointer ${highlight ? 'text-indigo-600' : isDarkMode ? 'text-slate-400 group-focus-within:text-indigo-500' : 'text-slate-500 group-focus-within:text-indigo-500'}`}>
          {label}
        </label>
        {tooltip && (
          <Tooltip text={tooltip}>
            <HelpCircle size={16} className={isDarkMode ? 'text-slate-500' : 'text-slate-400'} />
          </Tooltip>
        )}
      </div>
      <div className="relative">
        {prefix && (
          <div className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium pointer-events-none ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            {prefix}
          </div>
        )}
        <input
          id={inputId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={handleBlur}
          min={type === 'number' ? "0" : undefined}
          step={type === 'number' ? "any" : undefined}
          onFocus={(e) => e.target.select()}
          aria-describedby={helperId}
          className={`
            w-full border rounded-xl
            focus:outline-none focus:ring-2 transition-all
            font-semibold
            ${compact ? 'py-2.5 px-4 text-sm' : 'py-3 px-4 text-base'}
            ${prefix ? 'pl-12' : ''}
            ${suffix ? 'pr-14' : ''}
            ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100 focus:bg-slate-600 focus:ring-indigo-500' : 'bg-slate-100 border-slate-200 focus:bg-white focus:ring-indigo-500 text-slate-800'}
            ${highlight
              ? 'border-indigo-200 focus:ring-indigo-500 text-indigo-900'
              : ''
            }
            ${!isValid ? 'border-red-500' : ''}
            ${className}
          `}
          style={highlight && !isDarkMode ? { backgroundColor: 'rgba(226, 232, 240, 0.3)' } : {}}
        />
        {suffix && (
          <div className={`absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold pointer-events-none ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            {suffix}
          </div>
        )}
      </div>
      {helper && <p id={helperId} className={`text-xs mt-2 ml-1 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{helper}</p>}
      {!isValid && <p className="text-xs mt-2 ml-1 text-red-500">O valor não pode ser negativo.</p>}
    </div>
  );
};

export default Input;