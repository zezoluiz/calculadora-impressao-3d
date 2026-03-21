import React from 'react';
import { Palette } from 'lucide-react';
import { getAllThemes } from '../utils/themes';

const ThemeSelector = ({ currentTheme, onThemeChange, isDarkMode = false }) => {
  const themes = getAllThemes();

  return (
    <div className={`fixed bottom-6 left-6 group`}>
      <button
        className={`p-3 rounded-full shadow-lg transition-all hover:scale-110 ${
          isDarkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100'
        } border ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}
        title="Trocar tema"
        aria-label="Abrir seletor de temas"
      >
        <Palette size={20} className="text-indigo-600" />
      </button>

      <div className={`absolute bottom-full left-0 mb-3 p-3 rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-2 gap-2 ${
        isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-200'
      }`}>
        {Object.entries(themes).map(([key, theme]) => (
          <button
            key={key}
            onClick={() => onThemeChange(key)}
            className={`px-3 py-2 rounded text-sm font-medium transition-all ${
              currentTheme === key
                ? 'ring-2 ring-indigo-500 bg-indigo-50 text-indigo-700'
                : isDarkMode
                ? 'text-slate-300 hover:bg-slate-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
            title={theme.name}
          >
            {theme.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;
