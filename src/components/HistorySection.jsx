import React, { useState, useMemo } from 'react';
import { RefreshCw, AlertCircle, Trash2, Search, ArrowUpDown, Copy } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import Card, { CardContent } from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input'; // Supondo que você tenha um componente Input

const HistorySection = ({ history, loadHistoryItem, handleDeleteHistory, isDarkMode = false, handleSaveFirstQuote, handleDuplicateQuote }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date-desc'); // 'date-desc', 'date-asc', 'price-desc', 'price-asc'

  const filteredAndSortedHistory = useMemo(() => {
    let result = history.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    switch (sortBy) {
      case 'date-asc':
        result.sort((a, b) => a.id - b.id);
        break;
      case 'price-desc':
        result.sort((a, b) => b.results.finalPrice - a.results.finalPrice);
        break;
      case 'price-asc':
        result.sort((a, b) => a.results.finalPrice - b.results.finalPrice);
        break;
      case 'date-desc':
      default:
        result.sort((a, b) => b.id - a.id);
        break;
    }

    return result;
  }, [history, searchTerm, sortBy]);

  return (
    <div className={`mt-12 pt-10 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'} border-t`}>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-slate-200'}`}>
            <RefreshCw size={20} className="text-indigo-600" />
            </div>
            <h3 className={`text-xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Histórico de Projetos</h3>
        </div>
        
        {history.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-2 sm:items-end">
            <div className="relative flex-1">
              <label htmlFor="search-history" className="sr-only">Buscar por nome</label>
              <Search size={20} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-slate-400' : 'text-slate-400'}`} />
              <Input
                id="search-history"
                type="text"
                name="search"
                placeholder="Buscar por nome..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11 w-full"
                isDarkMode={isDarkMode}
                compact
              />
            </div>
            <div className="relative">
              <label htmlFor="sort-history" className="sr-only">Ordenar</label>
              <ArrowUpDown size={20} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-slate-400' : 'text-slate-400'}`} />
              <select
                id="sort-history"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`w-full appearance-none border rounded-xl focus:outline-none focus:ring-2 transition-all font-semibold py-2.5 px-4 text-sm pl-11 pr-8 sm:w-auto
                  ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100 focus:ring-indigo-500' : 'bg-slate-100 border-slate-200 focus:bg-white focus:ring-indigo-500 text-slate-800'}`
                }
              >
                <option value="date-desc">Mais Recentes</option>
                <option value="date-asc">Mais Antigos</option>
                <option value="price-desc">Maior Preço</option>
                <option value="price-asc">Menor Preço</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <div className={`text-center py-16 rounded-2xl border-2 ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200'} border-dashed`}>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
            <AlertCircle className={isDarkMode ? "text-slate-500" : "text-slate-400"} size={32} />
          </div>
          <p className={`font-medium mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Seus orçamentos salvos aparecerão aqui.</p>
          <Button onClick={handleSaveFirstQuote} variant="primary" isDarkMode={isDarkMode}>
            Salvar Primeiro Orçamento
          </Button>
        </div>
      ) : filteredAndSortedHistory.length === 0 ? (
        <div className={`text-center py-16 rounded-2xl border-2 ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200'} border-dashed`}>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
            <Search className={isDarkMode ? "text-slate-500" : "text-slate-400"} size={32} />
          </div>
          <p className={`font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Nenhum resultado encontrado para "{searchTerm}".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedHistory.map((item) => (
            <Card key={item.id} className="flex flex-col group hover:shadow-xl focus-within:shadow-xl hover:-translate-y-1 focus-within:-translate-y-1 transition-all duration-300" isDarkMode={isDarkMode}>
                <CardContent className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                        <h4 className={`font-bold truncate pr-4 text-lg ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{item.name}</h4>
                        <span className={`text-xs uppercase font-bold px-2 py-1 rounded-md ${isDarkMode ? 'text-slate-400 bg-slate-700' : 'text-slate-400 bg-slate-100'}`}>{item.date}</span>
                    </div>

                    <div className={`grid grid-cols-2 gap-y-3 text-base mb-6 rounded-lg p-4 flex-1 ${isDarkMode ? 'text-slate-300 bg-slate-700/50' : 'text-slate-600 bg-slate-50'}`}>
                        <span>Peso:</span>
                        <span className={`text-right font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{item.details.printWeight}g</span>
                        
                        <span>Tempo:</span>
                        <span className={`text-right font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{item.details.printTimeHours}h {item.details.printTimeMinutes}m</span>
                        
                        <span className={`col-span-2 h-px my-2 ${isDarkMode ? 'bg-slate-600' : 'bg-slate-200'}`}></span>
                        
                        <span>Custo:</span>
                        <span className={`text-right font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{formatCurrency(item.results.totalCost)}</span>
                    </div>

                    <div className="flex items-center justify-between mb-5">
                        <span className={`text-sm font-semibold uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Preço Final</span>
                        <span className="text-2xl font-bold text-indigo-500">{formatCurrency(item.results.finalPrice)}</span>
                    </div>

                    <div className="flex gap-3 mt-auto">
                        <Button onClick={() => loadHistoryItem(item)} variant="secondary" className="flex-1" isDarkMode={isDarkMode}>
                            Carregar
                        </Button>
                        {handleDuplicateQuote && (
                          <Button onClick={() => handleDuplicateQuote(item)} variant="secondary" isDarkMode={isDarkMode} aria-label={`Duplicar orçamento ${item.name}`}>
                            <Copy size={18} aria-hidden="true" />
                          </Button>
                        )}
                        <Button onClick={() => handleDeleteHistory(item.id, item.name)} variant="danger" isDarkMode={isDarkMode} aria-label={`Deletar orçamento ${item.name}`}>
                            <Trash2 size={18} aria-hidden="true" />
                        </Button>
                    </div>
                </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistorySection;