import React from 'react';
import { X, Keyboard } from 'lucide-react';
import { KEYBOARD_SHORTCUTS } from '../hooks/useKeyboardShortcuts';

const KeyboardShortcutsModal = ({ isOpen, onClose, isDarkMode = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`rounded-2xl shadow-2xl max-w-md w-full ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between p-6 border-b" style={{borderColor: isDarkMode ? '#374151' : '#e2e8f0'}}>
          <div className="flex items-center gap-3">
            <Keyboard size={24} className="text-blue-600" />
            <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Atalhos de Teclado</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded hover:bg-slate-100 transition-colors ${isDarkMode ? 'hover:bg-slate-700' : ''}`}
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-3 max-h-96 overflow-y-auto">
          {Object.entries(KEYBOARD_SHORTCUTS).map(([shortcut, description]) => (
            <div key={shortcut} className="flex justify-between items-center gap-4">
              <span className={`font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                {description}
              </span>
              <kbd className={`px-3 py-1 rounded text-sm font-mono border ${
                isDarkMode
                  ? 'bg-slate-700 border-slate-600 text-slate-100'
                  : 'bg-slate-100 border-slate-300 text-slate-700'
              }`}>
                {shortcut}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcutsModal;
