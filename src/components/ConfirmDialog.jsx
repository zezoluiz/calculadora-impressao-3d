import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import Button from './ui/Button';

const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel, isDarkMode = false, isDestructive = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`rounded-2xl shadow-2xl max-w-sm w-full ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between p-6 border-b" style={{borderColor: isDarkMode ? '#374151' : '#e2e8f0'}}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${isDestructive ? 'bg-red-100' : 'bg-blue-100'}`}>
              <AlertTriangle size={20} className={isDestructive ? 'text-red-600' : 'text-blue-600'} />
            </div>
            <h2 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
          </div>
          <button
            onClick={onCancel}
            className={`p-1 rounded hover:bg-slate-100 transition-colors ${isDarkMode ? 'hover:bg-slate-700' : ''}`}
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <p className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>{message}</p>
        </div>

        <div className="flex gap-3 p-6 border-t" style={{borderColor: isDarkMode ? '#374151' : '#e2e8f0'}}>
          <Button onClick={onCancel} variant="secondary" className="flex-1" isDarkMode={isDarkMode}>
            Cancelar
          </Button>
          <Button 
            onClick={onConfirm} 
            variant={isDestructive ? 'danger' : 'primary'}
            className="flex-1"
            isDarkMode={isDarkMode}
          >
            Confirmar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
