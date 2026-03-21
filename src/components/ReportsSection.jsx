import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';
import Card, { CardHeader, CardContent } from './ui/Card';
import { formatCurrency } from '../utils/format';

const ReportsSection = ({ results, values, isDarkMode = false }) => {
  const costData = [
    { name: 'Material', value: results.materialCost },
    { name: 'Energia', value: results.energyCost },
    { name: 'Mão de Obra', value: results.laborCost },
    { name: 'Depreciação', value: parseFloat(values.machineDepreciation) },
    { name: 'Outros', value: parseFloat(values.otherCosts) },
    { name: 'Risco', value: results.failureCost },
  ];

  const priceData = [
    { name: 'Custo Total', value: results.totalCost },
    { name: 'Lucro', value: results.profitAmount },
  ];

  const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef444444', '#8b5cf6', '#f97316'];
  const PROFIT_COLORS = ['#6366f1', '#10b981'];

  const chartTextColor = isDarkMode ? '#cbd5e1' : '#475569';
  const gridColor = isDarkMode ? '#475569' : '#e2e8f0';

  return (
    <div className="mt-12 space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className={`p-2 rounded-lg border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-slate-200'}`}>
          <TrendingUp size={20} className="text-purple-600" />
        </div>
        <h3 className={`text-xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Relatórios e Gráficos</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Custos - Pizza */}
        <Card isDarkMode={isDarkMode}>
          <CardHeader isDarkMode={isDarkMode}>
            <h4 className={`text-lg font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Composição de Custos</h4>
          </CardHeader>
          <CardContent>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={costData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {costData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                      border: `1px solid ${isDarkMode ? '#475569' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      color: chartTextColor
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico de Preço Final - Barras */}
        <Card isDarkMode={isDarkMode}>
          <CardHeader isDarkMode={isDarkMode}>
            <h4 className={`text-lg font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Custo vs Lucro</h4>
          </CardHeader>
          <CardContent>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="name" stroke={chartTextColor} />
                  <YAxis stroke={chartTextColor} />
                  <Tooltip 
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                      border: `1px solid ${isDarkMode ? '#475569' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      color: chartTextColor
                    }}
                  />
                  <Legend />
                  <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]}>
                    {priceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PROFIT_COLORS[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Resumo de Custos */}
      <Card isDarkMode={isDarkMode}>
        <CardHeader isDarkMode={isDarkMode}>
          <h4 className={`text-lg font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Resumo Detalhado dos Custos</h4>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700 text-slate-300' : 'border-slate-200 text-slate-600'}`}>
                  <th className="text-left py-3 px-4 font-semibold">Item</th>
                  <th className="text-right py-3 px-4 font-semibold">Valor</th>
                  <th className="text-right py-3 px-4 font-semibold">% do Total</th>
                </tr>
              </thead>
              <tbody>
                {costData.map((item) => (
                  <tr key={item.name} className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <td className={`py-3 px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{item.name}</td>
                    <td className={`text-right py-3 px-4 font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                      {formatCurrency(item.value)}
                    </td>
                    <td className={`text-right py-3 px-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {((item.value / results.totalCost) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
                <tr className={isDarkMode ? 'bg-slate-700/30' : 'bg-slate-50'}>
                  <td className={`py-3 px-4 font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>Total de Custos</td>
                  <td className={`text-right py-3 px-4 font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                    {formatCurrency(results.totalCost)}
                  </td>
                  <td className="text-right py-3 px-4 font-bold text-indigo-600">100%</td>
                </tr>
                <tr className={isDarkMode ? 'bg-slate-700/30' : 'bg-green-50'}>
                  <td className={`py-3 px-4 font-semibold ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>Lucro Líquido</td>
                  <td className={`text-right py-3 px-4 font-bold ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>
                    {formatCurrency(results.profitAmount)}
                  </td>
                  <td className="text-right py-3 px-4 font-bold text-green-600">{values.profitMargin}%</td>
                </tr>
                <tr className={isDarkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'}>
                  <td className={`py-3 px-4 font-semibold ${isDarkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>Preço Final</td>
                  <td className={`text-right py-3 px-4 font-bold text-lg ${isDarkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>
                    {formatCurrency(results.finalPrice)}
                  </td>
                  <td className="text-right py-3 px-4 font-bold text-indigo-600">
                    {(((results.finalPrice - results.totalCost) / results.finalPrice) * 100).toFixed(1)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportsSection;
