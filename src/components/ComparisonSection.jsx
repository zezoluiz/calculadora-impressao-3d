import React, { useState, useMemo } from 'react';
import { BarChart3, X } from 'lucide-react';
import Card, { CardHeader, CardContent } from './ui/Card';
import Button from './ui/Button';
import { formatCurrency } from '../utils/format';

const ComparisonSection = ({ history, isDarkMode = false }) => {
  const [selectedIds, setSelectedIds] = useState([]);

  const compareItems = useMemo(() => {
    return history.filter(item => selectedIds.includes(item.id));
  }, [history, selectedIds]);

  const toggleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === history.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(history.map(item => item.id));
    }
  };

  if (compareItems.length === 0) {
    return (
      <div className={`mt-12 pt-10 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'} border-t`}>
        <div className="flex items-center gap-3 mb-8">
          <div className={`p-2 rounded-lg border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-slate-200'}`}>
            <BarChart3 size={20} className="text-cyan-600" />
          </div>
          <h3 className={`text-xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Comparar Orçamentos</h3>
        </div>
        <div className={`text-center py-12 rounded-2xl border-2 ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200'} border-dashed`}>
          <p className={`${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Selecione pelo menos 2 orçamentos para comparar
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`mt-12 pt-10 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'} border-t`}>
      <div className="flex items-center gap-3 mb-8">
        <div className={`p-2 rounded-lg border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-slate-200'}`}>
          <BarChart3 size={20} className="text-cyan-600" />
        </div>
        <h3 className={`text-xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
          Comparar Orçamentos ({compareItems.length} selecionados)
        </h3>
      </div>

      <Card isDarkMode={isDarkMode}>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <th className="text-left py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === history.length}
                      onChange={toggleAll}
                      className="rounded"
                    />
                  </th>
                  <th className={`text-left py-3 px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Nome do Projeto</th>
                  <th className={`text-right py-3 px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Peso (g)</th>
                  <th className={`text-right py-3 px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Tempo</th>
                  <th className={`text-right py-3 px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Custo</th>
                  <th className={`text-right py-3 px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Lucro</th>
                  <th className={`text-right py-3 px-4 font-semibold text-indigo-600`}>Preço Final</th>
                </tr>
              </thead>
              <tbody>
                {compareItems.map((item) => (
                  <tr key={item.id} className={`border-b ${isDarkMode ? 'border-slate-700 hover:bg-slate-800/50' : 'border-slate-100 hover:bg-slate-50'} transition-colors`}>
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(item.id)}
                        onChange={() => toggleSelect(item.id)}
                        className="rounded"
                      />
                    </td>
                    <td className={`py-3 px-4 font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{item.name}</td>
                    <td className={`text-right py-3 px-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{item.details.printWeight}</td>
                    <td className={`text-right py-3 px-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.details.printTimeHours}h {item.details.printTimeMinutes}m
                    </td>
                    <td className={`text-right py-3 px-4 font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {formatCurrency(item.results.totalCost)}
                    </td>
                    <td className={`text-right py-3 px-4 font-medium text-green-600`}>
                      {formatCurrency(item.results.profitAmount)}
                    </td>
                    <td className={`text-right py-3 px-4 font-bold text-indigo-600`}>
                      {formatCurrency(item.results.finalPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {compareItems.length >= 2 && (
            <div className={`mt-6 pt-6 border-t grid grid-cols-2 sm:grid-cols-4 gap-4 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Custo Médio</p>
                <p className={`text-xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                  {formatCurrency(compareItems.reduce((sum, item) => sum + item.results.totalCost, 0) / compareItems.length)}
                </p>
              </div>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Preço Médio</p>
                <p className={`text-xl font-bold text-indigo-600`}>
                  {formatCurrency(compareItems.reduce((sum, item) => sum + item.results.finalPrice, 0) / compareItems.length)}
                </p>
              </div>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Maior Preço</p>
                <p className={`text-xl font-bold text-emerald-600`}>
                  {formatCurrency(Math.max(...compareItems.map(item => item.results.finalPrice)))}
                </p>
              </div>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Menor Preço</p>
                <p className={`text-xl font-bold text-orange-600`}>
                  {formatCurrency(Math.min(...compareItems.map(item => item.results.finalPrice)))}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ComparisonSection;
