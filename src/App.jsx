import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Package, Zap, Clock, Save, Download, Upload, Copy, FileText, History, Keyboard } from 'lucide-react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import HistorySection from './components/HistorySection';
import ReportsSection from './components/ReportsSection';
import ComparisonSection from './components/ComparisonSection';
import Card, { CardContent } from './components/ui/Card';
import Button from './components/ui/Button';
import ConfirmDialog from './components/ConfirmDialog';
import ThemeSelector from './components/ThemeSelector';
import ChangeHistoryModal from './components/ChangeHistoryModal';
import KeyboardShortcutsModal from './components/KeyboardShortcutsModal';
import { ToastContainer, showToast } from './components/Toast';
import { useClipboard, useValidation } from './hooks/useUtils';
import { useChangeHistory } from './hooks/useChangeHistory';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { usePDFExport } from './utils/usePDFExport';
import { CURRENCIES } from './utils/currencies';

export default function App() {
  // --- Estados do Formulário ---
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('light');
  const [currency, setCurrency] = useState('BRL');
  const [values, setValues] = useState({
    // Material
    filamentPrice: 120.00, // R$ por rolo
    filamentWeight: 1000,  // gramas por rolo
    printWeight: 50,       // gramas da peça
    
    // Energia
    powerConsumption: 300, // Watts
    energyCost: 0.85,      // R$ por kWh
    printTimeHours: 5,     // Horas
    printTimeMinutes: 30,  // Minutos
    
    // Trabalho e Outros
    postProcessingTime: 15, // Minutos
    hourlyRate: 25.00,      // R$ por hora de trabalho manual
    failureMargin: 10,      // % margem de segurança/falha
    machineDepreciation: 2.00, // R$ taxa fixa por impressão (desgaste)
    otherCosts: 0.00,       // Verniz, lixa, cola, etc.

    // Lucro
    profitMargin: 50        // % sobre o custo total
  });

  const [isSaving, setIsSaving] = useState(false);
  const [history, setHistory] = useState([]);
  const [quoteName, setQuoteName] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const fileInputRef = useRef(null);
  const quoteNameInputRef = useRef(null);

  // --- New states ---
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, id: null });
  const [showChangeHistory, setShowChangeHistory] = useState(false);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [changeHistoryList, setChangeHistoryList] = useState([]);

  // --- Hooks ---
  const { copyToClipboard } = useClipboard();
  const { validateValues } = useValidation();
  const { exportToPDF } = usePDFExport();
  const { addChange, getHistory, clearHistory } = useChangeHistory();

  // --- Keyboard shortcuts ---
  useKeyboardShortcuts({
    'ctrl+s': () => handleSaveQuote(),
    'ctrl+e': () => results.finalPrice > 0 && exportToPDF(quoteName || 'Orcamento', values, results, values),
    'ctrl+shift+e': () => handleExportData(),
    'ctrl+i': () => handleImportClick(),
    '?': () => setShowKeyboardShortcuts(true)
  });

  // --- Carregar dados salvos (Configurações gerais) ---
  useEffect(() => {
    const savedConfig = localStorage.getItem('3dCalcConfig');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues(prev => ({
        ...prev,
        filamentPrice: parsed.filamentPrice || prev.filamentPrice,
        filamentWeight: parsed.filamentWeight || prev.filamentWeight,
        energyCost: parsed.energyCost || prev.energyCost,
        powerConsumption: parsed.powerConsumption || prev.powerConsumption,
        hourlyRate: parsed.hourlyRate || prev.hourlyRate,
      }));
    }
    
    // Load saved theme and currency
    const savedTheme = localStorage.getItem('3dCalcTheme');
    if (savedTheme) {
      setCurrentTheme(savedTheme);
      if (savedTheme === 'dark' || savedTheme.includes('Dark')) {
        setIsDarkMode(true);
      }
    }
    
    const savedCurrency = localStorage.getItem('3dCalcCurrency');
    if (savedCurrency && CURRENCIES[savedCurrency]) {
      setCurrency(savedCurrency);
    }
  }, []);

  // --- Carregar histórico ---
  useEffect(() => {
    const savedHistory = localStorage.getItem('3dCalcHistory');
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHistory(parsedHistory);
      } catch (error) {
        console.error('Erro ao carregar histórico:', error);
      }
    }
    setIsInitialized(true);
  }, []);

  // --- Salvar tema quando alterado ---
  useEffect(() => {
    localStorage.setItem('3dCalcTheme', currentTheme);
    localStorage.setItem('3dCalcDarkMode', JSON.stringify(isDarkMode));
  }, [currentTheme, isDarkMode]);

  // --- Salvar moeda quando alterada ---
  useEffect(() => {
    localStorage.setItem('3dCalcCurrency', currency);
  }, [currency]);

  // --- Salvar histórico de alterações ---
  useEffect(() => {
    setChangeHistoryList(getHistory());
  }, []);

  // --- Salvar configurações no localStorage quando alteradas ---
  useEffect(() => {
    localStorage.setItem('3dCalcConfig', JSON.stringify({
      filamentPrice: values.filamentPrice,
      filamentWeight: values.filamentWeight,
      energyCost: values.energyCost,
      powerConsumption: values.powerConsumption,
      hourlyRate: values.hourlyRate
    }));
  }, [values.filamentPrice, values.filamentWeight, values.energyCost, values.powerConsumption, values.hourlyRate]);

  // --- Salvar Histórico ---
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('3dCalcHistory', JSON.stringify(history));
    }
  }, [history, isInitialized]);

  // --- Alternar Tema Escuro ---
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    setCurrentTheme(isDarkMode ? 'light' : 'dark');
  };

  // --- Cálculos ---
  const results = useMemo(() => {
    const materialCost = (values.filamentPrice / values.filamentWeight) * values.printWeight;
    const totalTimeHours = values.printTimeHours + (values.printTimeMinutes / 60);
    const energyCost = (values.powerConsumption / 1000) * totalTimeHours * values.energyCost;
    const laborCost = (values.postProcessingTime / 60) * values.hourlyRate;
    const subTotal = materialCost + energyCost + laborCost + parseFloat(values.machineDepreciation) + parseFloat(values.otherCosts);
    const failureCost = subTotal * (values.failureMargin / 100);
    const totalCost = subTotal + failureCost;
    const profitAmount = totalCost * (values.profitMargin / 100);
    const finalPrice = totalCost + profitAmount;

    return {
      materialCost,
      energyCost,
      laborCost,
      failureCost,
      totalCost,
      profitAmount,
      finalPrice
    };
  }, [values]);

  // --- Manipuladores ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const numValue = parseFloat(value) || 0;
    
    // Validação básica
    if (numValue < 0) {
      showToast.error('Valores negativos não são permitidos');
      return;
    }

    setValues(prev => ({
      ...prev,
      [name]: numValue
    }));

    // Track change
    addChange('Alterado', `${name}: ${numValue}`);
  };

  const handleSaveQuote = () => {
    if (!quoteName.trim()) {
      showToast.error('Por favor, digite um nome para o orçamento');
      quoteNameInputRef.current?.focus();
      return;
    }

    const { isValid, errors } = validateValues(values);
    if (!isValid) {
      const errorMessage = Object.values(errors)[0];
      showToast.error(errorMessage);
      return;
    }
    
    setIsSaving(true);
    setSaveMessage('');
    
    setTimeout(() => {
      const now = Date.now();
      const dateStr = new Date().toLocaleDateString('pt-BR');
      const newQuote = {
        id: now,
        name: quoteName,
        date: dateStr,
        details: { ...values },
        results: { ...results }
      };

      setHistory([newQuote, ...history]);
      const savedName = quoteName;
      setQuoteName('');
      addChange('Orçamento Salvo', `"${savedName}" - R$ ${results.finalPrice.toFixed(2)}`);
      showToast.success(`Orçamento "${savedName}" salvo com sucesso!`);
      
      setIsSaving(false);
    }, 750);
  };

  const handleDeleteHistoryWithConfirm = (id, name) => {
    setDeleteConfirm({ isOpen: true, id, name });
  };

  const confirmDelete = () => {
    if (deleteConfirm.id) {
      setHistory(history.filter(item => item.id !== deleteConfirm.id));
      addChange('Orçamento Deletado', deleteConfirm.name);
      showToast.success('Orçamento deletado com sucesso');
    }
    setDeleteConfirm({ isOpen: false, id: null, name: null });
  };

  const handleDuplicateQuote = (item) => {
    setValues(item.details);
    setQuoteName(`Cópia de ${item.name}`);
    addChange('Orçamento Duplicado', item.name);
    showToast.success('Orçamento duplicado! Configure o nome e clique em salvar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    quoteNameInputRef.current?.focus();
  };

  const handleCopyPrice = () => {
    const priceText = `R$ ${results.finalPrice.toFixed(2).replace('.', ',')}`;
    copyToClipboard(priceText, 'Preço copiado para a área de transferência!');
  };

  const handleLoadHistoryItem = (item) => {
    setValues(item.details);
    addChange('Orçamento Carregado', item.name);
    showToast.info(`Carregado: ${item.name}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleThemeChange = (newTheme) => {
    setCurrentTheme(newTheme);
    if (newTheme === 'dark' || newTheme.includes('Dark')) {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }
    addChange('Tema Alterado', newTheme);
    showToast.info(`Tema: ${newTheme}`);
  };

  const handleSaveFirstQuote = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    quoteNameInputRef.current?.focus();
  };

  // --- Exportar dados ---
  const handleExportData = () => {
    const dataToExport = {
      config: {
        filamentPrice: values.filamentPrice,
        filamentWeight: values.filamentWeight,
        energyCost: values.energyCost,
        powerConsumption: values.powerConsumption,
        hourlyRate: values.hourlyRate
      },
      history: history,
      darkMode: isDarkMode,
      theme: currentTheme,
      currency: currency,
      exportDate: new Date().toISOString(),
      version: '2.0'
    };

    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `calculadora-3d-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    addChange('Dados Exportados', `${history.length} orçamentos`);
    showToast.success('Backup exportado com sucesso!');
  };

  // --- Importar dados ---
  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        if (!importedData.config || !importedData.history) {
          showToast.error('Arquivo inválido. O arquivo deve conter configurações e histórico.');
          return;
        }

        setValues(prev => ({
          ...prev,
          ...importedData.config
        }));

        setHistory(importedData.history);

        if (importedData.darkMode !== undefined) {
          setIsDarkMode(importedData.darkMode);
        }

        if (importedData.theme) {
          setCurrentTheme(importedData.theme);
        }

        if (importedData.currency && CURRENCIES[importedData.currency]) {
          setCurrency(importedData.currency);
        }

        addChange('Dados Importados', `${importedData.history.length} orçamentos`);
        showToast.success('Dados importados com sucesso!');
      } catch (error) {
        showToast.error('Erro ao importar arquivo. Verifique se o arquivo é válido.');
        console.error('Erro na importação:', error);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const materialValues = {
    filamentPrice: values.filamentPrice,
    filamentWeight: values.filamentWeight,
    printWeight: values.printWeight,
  };

  const energyValues = {
    powerConsumption: values.powerConsumption,
    energyCost: values.energyCost,
    printTimeHours: values.printTimeHours,
    printTimeMinutes: values.printTimeMinutes,
  };

  const operationalValues = {
    postProcessingTime: values.postProcessingTime,
    hourlyRate: values.hourlyRate,
    machineDepreciation: values.machineDepreciation,
    otherCosts: values.otherCosts,
    failureMargin: values.failureMargin,
  };

  return (
    <div className={isDarkMode ? "min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-900 selection:text-indigo-300 pb-12" : "min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-700 pb-12"}>
      
      <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 w-full fixed top-0 z-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <Header isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />

        <div className="mb-4 flex items-center gap-2">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className={`px-3 py-2 rounded-lg border font-semibold text-sm ${
              isDarkMode
                ? 'bg-slate-800 border-slate-600 text-slate-100'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {Object.entries(CURRENCIES).map(([code, info]) => (
              <option key={code} value={code}>{code} - {info.name}</option>
            ))}
          </select>
          <button 
            onClick={() => setShowChangeHistory(true)}
            className={`p-2 rounded-lg border transition-colors ${
              isDarkMode
                ? 'bg-slate-800 border-slate-600 hover:bg-slate-700'
                : 'bg-white border-slate-200 hover:bg-slate-100'
            }`}
            title="Ver histórico de alterações"
          >
            <History size={18} className="text-purple-600" />
          </button>
          <button 
            onClick={() => setShowKeyboardShortcuts(true)}
            className={`p-2 rounded-lg border transition-colors ${
              isDarkMode
                ? 'bg-slate-800 border-slate-600 hover:bg-slate-700'
                : 'bg-white border-slate-200 hover:bg-slate-100'
            }`}
            title="Ver atalhos de teclado"
          >
            <Keyboard size={18} className="text-blue-600" />
          </button>
        </div>

        <Card>
          <CardContent>
            <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-8 space-y-8">
                <InputSection title="Material & Filamento" icon={<Package size={20} className="text-indigo-500" />} values={materialValues} handleInputChange={handleInputChange} isDarkMode={isDarkMode} />
                <InputSection title="Energia & Tempo" icon={<Zap size={20} className="text-amber-500" />} values={energyValues} handleInputChange={handleInputChange} isDarkMode={isDarkMode} hasTimeInput={true} />
                <InputSection title="Custos Operacionais" icon={<Clock size={20} className="text-emerald-500" />} values={operationalValues} handleInputChange={handleInputChange} isDarkMode={isDarkMode} />
              </div>

              <aside className="lg:col-span-4">
                <ResultsSection results={results} values={values} handleInputChange={handleInputChange} isDarkMode={isDarkMode} />
              </aside>

            </main>
          </CardContent>
        </Card>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <CardContent>
                    <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Salvar Orçamento</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                    <input
                        ref={quoteNameInputRef}
                        type="text" 
                        placeholder="Nome do projeto (ex: Vaso Low Poly)" 
                        className="flex-1 px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                        value={quoteName}
                        onChange={(e) => setQuoteName(e.target.value)}
                    />
                    <Button 
                      onClick={handleSaveQuote} 
                      aria-label="Salvar Orçamento"
                      isLoading={isSaving}
                      disabled={!quoteName.trim()}
                    >
                      {!isSaving && <Save size={20} aria-hidden="true" />}
                    </Button>
                    <Button
                      onClick={() => results.finalPrice > 0 && exportToPDF(quoteName || 'Orcamento', values, results, values)}
                      variant="secondary"
                      aria-label="Exportar para PDF"
                      disabled={!quoteName.trim() || results.finalPrice === 0}
                      className="flex items-center gap-2"
                    >
                      <FileText size={18} aria-hidden="true" />
                      PDF
                    </Button>
                    <Button
                      onClick={handleCopyPrice}
                      variant="secondary"
                      aria-label="Copiar preço"
                      disabled={results.finalPrice === 0}
                      className="flex items-center gap-2"
                    >
                      <Copy size={18} aria-hidden="true" />
                    </Button>
                    </div>
                    {saveMessage && (
                        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg" role="alert">
                            <p className="text-sm text-green-800 font-medium">{saveMessage}</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardContent>
                    <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Backup de Dados</label>
                    <p className="text-sm text-slate-600 mb-4">Exporte ou importe suas configurações e histórico.</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button onClick={handleExportData} variant="secondary" className="flex items-center gap-2">
                            <Download size={18} aria-hidden="true" />
                            Exportar
                        </Button>
                        <Button onClick={handleImportClick} variant="secondary" className="flex items-center gap-2">
                            <Upload size={18} aria-hidden="true" />
                            Importar
                        </Button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".json"
                            onChange={handleImportData}
                            className="hidden"
                        />
                    </div>
                </CardContent>
            </Card>
        </div>

<HistorySection 
          history={history} 
          loadHistoryItem={handleLoadHistoryItem} 
          handleDeleteHistory={handleDeleteHistoryWithConfirm}
          isDarkMode={isDarkMode} 
          handleSaveFirstQuote={handleSaveFirstQuote}
          handleDuplicateQuote={handleDuplicateQuote}
        />

        <ReportsSection results={results} values={values} isDarkMode={isDarkMode} />

        <ComparisonSection history={history} isDarkMode={isDarkMode} />

        <ConfirmDialog
          isOpen={deleteConfirm.isOpen}
          title="Deletar Orçamento"
          message={`Tem certeza que deseja deletar o orçamento "${deleteConfirm.name}"? Esta ação não pode ser desfeita.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteConfirm({ isOpen: false, id: null, name: null })}
          isDarkMode={isDarkMode}
          isDestructive={true}
        />

        <ChangeHistoryModal
          isOpen={showChangeHistory}
          history={changeHistoryList}
          onClose={() => setShowChangeHistory(false)}
          isDarkMode={isDarkMode}
        />

        <KeyboardShortcutsModal
          isOpen={showKeyboardShortcuts}
          onClose={() => setShowKeyboardShortcuts(false)}
          isDarkMode={isDarkMode}
        />

        <ThemeSelector
          currentTheme={currentTheme}
          onThemeChange={handleThemeChange}
          isDarkMode={isDarkMode}
        />

        <ToastContainer />
      </div>
    </div>
  );
}
