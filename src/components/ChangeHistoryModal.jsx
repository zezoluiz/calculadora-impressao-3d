import React, { useState } from 'react';
import { History, X } from 'lucide-react';
import Card, { CardHeader, CardContent } from './ui/Card';
import { formatCurrency } from '../utils/format';

const ChangeHistoryModal = ({ isOpen, history, onClose, isDarkMode = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`rounded-2xl shadow-2xl max-w-2xl w-full max-h-96 overflow-hidden flex flex-col ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between p-6 border-b" style={{borderColor: isDarkMode ? '#374151' : '#e2e8f0'}}>
          <div className="flex items-center gap-3">
            <History size={24} className="text-purple-600" />
            <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Histórico de Alterações</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded hover:bg-slate-100 transition-colors ${isDarkMode ? 'hover:bg-slate-700' : ''}`}
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {history.length === 0 ? (
            <div className={`p-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              <p>Nenhuma alteração registrada ainda</p>
            </div>
          ) : (
            <div className="space-y-2 p-4">
              {history.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-lg border ${
                    isDarkMode ? 'bg-slate-700/50 border-slate-600' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      {item.action}
                    </span>
                    <span className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                      {new Date(item.timestamp).toLocaleTimeString('pt-BR')}
                    </span>
                  </div>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {typeof item.details === 'string' ? item.details : JSON.stringify(item.details)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChangeHistoryModal;
