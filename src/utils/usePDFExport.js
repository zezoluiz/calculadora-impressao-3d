import { useCallback } from 'react';
import html2pdf from 'html2pdf.js';
import { showToast } from '../components/Toast';
import { formatCurrency } from './format';

export const usePDFExport = () => {
  const exportToPDF = useCallback((quoteName, details, results, values) => {
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #1f2937;">
        <div style="border-bottom: 3px solid #4f46e5; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="margin: 0; color: #4f46e5; font-size: 28px;">Orçamento - Calculadora 3D</h1>
          <p style="margin: 5px 0; color: #6b7280; font-size: 14px;">Amorah Personalizados</p>
        </div>

        <div style="margin-bottom: 30px;">
          <h2 style="color: #1f2937; font-size: 20px; margin-bottom: 15px;">Informações do Projeto</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background: #f3f4f6;">
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Projeto:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;">${quoteName}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Data:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;">${new Date().toLocaleDateString('pt-BR')}</td>
            </tr>
            <tr style="background: #f3f4f6;">
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Peso da Peça:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;">${details.printWeight}g</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Tempo de Impressão:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;">${details.printTimeHours}h ${details.printTimeMinutes}m</td>
            </tr>
          </table>
        </div>

        <div style="margin-bottom: 30px;">
          <h2 style="color: #1f2937; font-size: 20px; margin-bottom: 15px;">Análise de Custos</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background: #f3f4f6;">
              <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Material</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; text-align: right;">${formatCurrency(results.materialCost)}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Energia</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; text-align: right;">${formatCurrency(results.energyCost)}</td>
            </tr>
            <tr style="background: #f3f4f6;">
              <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Mão de Obra</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; text-align: right;">${formatCurrency(results.laborCost)}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Depreciação & Outros</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; text-align: right;">${formatCurrency(parseFloat(values.machineDepreciation) + parseFloat(values.otherCosts))}</td>
            </tr>
            <tr style="background: #fef3c7; font-weight: bold;">
              <td style="padding: 12px; border: 1px solid #e5e7eb;">Risco (${values.failureMargin}%)</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; text-align: right; color: #d97706;">${formatCurrency(results.failureCost)}</td>
            </tr>
            <tr style="background: #e0e7ff; font-weight: bold; font-size: 16px;">
              <td style="padding: 12px; border: 1px solid #4f46e5;">CUSTO TOTAL</td>
              <td style="padding: 12px; border: 1px solid #4f46e5; text-align: right; color: #4f46e5;">${formatCurrency(results.totalCost)}</td>
            </tr>
          </table>
        </div>

        <div style="margin-bottom: 30px;">
          <h2 style="color: #1f2937; font-size: 20px; margin-bottom: 15px;">Precificação Final</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background: #f3f4f6;">
              <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Custo Total</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; text-align: right;">${formatCurrency(results.totalCost)}</td>
            </tr>
            <tr style="background: #d1fae5;">
              <td style="padding: 12px; border: 1px solid #10b981; font-weight: bold;">Lucro (${values.profitMargin}%)</td>
              <td style="padding: 12px; border: 1px solid #10b981; text-align: right; color: #059669; font-weight: bold;">${formatCurrency(results.profitAmount)}</td>
            </tr>
            <tr style="background: #c7d2fe; border: 2px solid #4f46e5;">
              <td style="padding: 15px; font-weight: bold; font-size: 18px; color: #4f46e5;">PREÇO SUGERIDO</td>
              <td style="padding: 15px; text-align: right; font-size: 24px; font-weight: bold; color: #4f46e5;">${formatCurrency(results.finalPrice)}</td>
            </tr>
          </table>
        </div>

        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px;">
          <p style="margin: 0;">Documento gerado automaticamente pela Calculadora 3D Pro</p>
          <p style="margin: 5px 0; color: #9ca3af;">${new Date().toLocaleString('pt-BR')}</p>
        </div>
      </div>
    `;

    const opt = {
      margin: 10,
      filename: `orcamento-${quoteName}-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };

    html2pdf().set(opt).from(element).save();
    showToast.success('PDF exportado com sucesso!');
  }, []);

  return { exportToPDF };
};
