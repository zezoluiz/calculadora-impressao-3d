import React from 'react';
import { Layers, Settings, Moon, Sun } from 'lucide-react';

const Header = ({ isDarkMode, onToggleDarkMode }) => {
  return (
    <header className={`mb-10 flex flex-col items-center gap-4 border-b pb-6 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
            <Layers className="text-white w-6 h-6" />
          </div>
          <h1 className={`text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            Calculadora 3D <span className="text-indigo-600">Pro</span>
          </h1>
        </div>
        <p className={`font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Precificação de peças 3D da Amorah Personalizados</p>
      </div>
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-sm border text-xs font-semibold ${isDarkMode ? 'bg-slate-800 border-slate-600 text-slate-300' : 'bg-white border-slate-100 text-slate-400'}`}>
        <Settings size={14} />
        <span>CONFIGURAÇÕES SALVAS AUTOMATICAMENTE</span>
      </div>
      <button
        onClick={onToggleDarkMode}
        className={`fixed top-6 right-6 p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'}`}
        title={isDarkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
      >
        {isDarkMode ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-slate-600" />}
      </button>
    </header>
  );
};

export default Header;