import React, { useState, useEffect } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import Card, { CardHeader, CardContent } from './ui/Card';

const ResultRow = ({ label, value, isWarning, isDarkMode = false }) => {
    return (
      <div className="flex justify-between items-center text-base">
        <span className={isWarning ? "text-orange-400" : isDarkMode ? "text-slate-400" : "text-slate-500"}>{label}</span>
        <span className={`font-mono ${isWarning ? "text-orange-400" : isDarkMode ? "text-slate-100" : "text-slate-800"}`}>{formatCurrency(value)}</span>
      </div>
    );
  };

const ResultsSection = ({ results, values, handleInputChange, isDarkMode = false }) => {
  const [priceUpdated, setPriceUpdated] = useState(false);

  useEffect(() => {
    if (results.finalPrice > 0) {
      setPriceUpdated(true);
      const timer = setTimeout(() => setPriceUpdated(false), 500);
      return () => clearTimeout(timer);
    }
  }, [results.finalPrice]);

  return (
    <div className="lg:col-span-4">
      <div className="sticky top-8 space-y-6">
        <Card isDarkMode={isDarkMode}>
            <CardHeader isDarkMode={isDarkMode}>
                <div className="flex items-center gap-3">
                    <Calculator size={20} className="text-indigo-500"/>
                    <h2 className={`text-lg font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Resumo Financeiro</h2>
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                <ResultRow label="Material" value={results.materialCost} isDarkMode={isDarkMode} />
                <ResultRow label="Energia" value={results.energyCost} isDarkMode={isDarkMode} />
                <ResultRow label="Mão de Obra" value={results.laborCost} isDarkMode={isDarkMode} />
                <ResultRow label="Deprec. & Outros" value={(parseFloat(values.machineDepreciation) + parseFloat(values.otherCosts))} isDarkMode={isDarkMode} />
                <ResultRow label={`Risco (${values.failureMargin}%)`} value={results.failureCost} isWarning isDarkMode={isDarkMode} />
                
                <div className={`h-px !my-3 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}></div>
                
                <div className="flex justify-between items-end">
                  <span className={`text-lg ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Custo Total</span>
                  <span className={`text-2xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{formatCurrency(results.totalCost)}</span>
                </div>
            </CardContent>
        </Card>

        <Card isDarkMode={isDarkMode}>
            <CardContent>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-bold text-emerald-500 flex items-center gap-1 uppercase tracking-wider">
                    <TrendingUp size={14}/> Margem de Lucro (%)
                    </label>
                    <input
                    type="number"
                    name="profitMargin"
                    value={values.profitMargin}
                    onChange={handleInputChange}
                    className={`w-20 border rounded-lg text-center font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base py-1 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'}`}
                    />
                </div>
                <div className="flex justify-between items-baseline mt-2">
                    <span className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Lucro Líquido</span>
                    <span className="text-emerald-500 font-bold text-lg">{formatCurrency(results.profitAmount)}</span>
                </div>
            </CardContent>
        </Card>

        <div className={`text-center p-6 rounded-xl ${isDarkMode ? 'bg-slate-800 text-slate-100' : 'bg-indigo-600 text-white'} ${priceUpdated ? 'price-updated' : ''}`} role="status" aria-live="polite">
            <p className={`text-sm uppercase tracking-wider mb-2 ${isDarkMode ? 'text-slate-400' : 'text-indigo-200'}`}>Preço Sugerido</p>
            <div className="text-5xl font-extrabold tracking-tight leading-none">
                <span className={`text-3xl font-normal align-top mr-1 ${isDarkMode ? 'text-slate-400' : 'text-indigo-200'}`}>R$</span>
                {results.finalPrice.toFixed(2).replace('.', ',')}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsSection;