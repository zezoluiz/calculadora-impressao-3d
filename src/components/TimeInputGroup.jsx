import React from 'react';
import Input from './ui/Input';

const TimeInputGroup = ({ values, handleInputChange, isDarkMode = false }) => {
  return (
    <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-amber-900/20 border-amber-800/30' : 'bg-amber-50 border-amber-100'}`}>
      <label className={`text-sm font-bold uppercase tracking-wider mb-3 block ${isDarkMode ? 'text-amber-300' : 'text-amber-800'}`}>Tempo de Impressão</label>
      <div className="flex gap-4">
        <div className="flex-1">
          <Input
            label="Horas"
            name="printTimeHours"
            value={values.printTimeHours}
            onChange={handleInputChange}
            compact
            isDarkMode={isDarkMode}
          />
        </div>
        <div className="flex-1">
          <Input
            label="Minutos"
            name="printTimeMinutes"
            value={values.printTimeMinutes}
            onChange={handleInputChange}
            compact
            isDarkMode={isDarkMode}
          />
        </div>
      </div>
    </div>
  );
};

export default TimeInputGroup;
