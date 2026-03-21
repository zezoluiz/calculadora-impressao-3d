import React from 'react';
import Card, { CardHeader, CardContent } from './ui/Card';
import Input from './ui/Input';
import TimeInputGroup from './TimeInputGroup';

const InputSection = ({ title, icon, values, handleInputChange, isDarkMode = false, hasTimeInput = false }) => {
  // Mapeamento de labels em português
  const labelMap = {
    filamentPrice: 'Preço do Rolo',
    filamentWeight: 'Peso do Rolo',
    printWeight: 'Peso da Peça',
    powerConsumption: 'Potência Máquina',
    energyCost: 'Custo Energia',
    postProcessingTime: 'Tempo Pós-Processamento',
    hourlyRate: 'Valor Hora Técnica',
    machineDepreciation: 'Depreciação Máquina',
    otherCosts: 'Outros Custos',
    failureMargin: 'Margem de Falha'
  };

  const genericValues = { ...values };
  if (hasTimeInput) {
    delete genericValues.printTimeHours;
    delete genericValues.printTimeMinutes;
  }

  return (
    <Card isDarkMode={isDarkMode}>
      <CardHeader isDarkMode={isDarkMode}>
        <div className="flex items-center gap-3">
          {icon}
          <h2 className={`text-lg font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{title}</h2>
        </div>
      </CardHeader>
      <CardContent>
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${hasTimeInput ? 'mb-6' : ''}`}>
          {Object.keys(genericValues).map((key) => (
            <Input
              key={key}
              label={labelMap[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
              name={key}
              value={values[key]}
              onChange={handleInputChange}
              prefix={key.includes('Price') || key.includes('Cost') || key.includes('Rate') ? 'R$' : ''}
              suffix={
                key.includes('Weight') ? 'g' :
                key.includes('powerConsumption') ? 'W' :
                key.includes('Time') ? 'min' :
                key.includes('Margin') ? '%' : ''
              }
              isDarkMode={isDarkMode}
              tooltip={
                key === 'machineDepreciation' ? 'Custo do desgaste da máquina e manutenção por impressão.' :
                key === 'failureMargin' ? 'Uma porcentagem de segurança para cobrir eventuais falhas de impressão.' :
                null
              }
            />
          ))}
        </div>
        {hasTimeInput && <TimeInputGroup values={values} handleInputChange={handleInputChange} isDarkMode={isDarkMode} />}
      </CardContent>
    </Card>
  );
};

export default InputSection;