import { useCallback } from 'react';
import { showToast } from '../components/Toast';

export const useClipboard = () => {
  const copyToClipboard = useCallback((text, message = 'Copiado!') => {
    navigator.clipboard.writeText(text).then(() => {
      showToast.success(message);
    }).catch(() => {
      showToast.error('Erro ao copiar');
    });
  }, []);

  return { copyToClipboard };
};

export const useValidation = () => {
  const validateValues = useCallback((values) => {
    const errors = {};

    if (values.filamentPrice < 0) errors.filamentPrice = 'Preço não pode ser negativo';
    if (values.filamentWeight <= 0) errors.filamentWeight = 'Peso deve ser maior que 0';
    if (values.printWeight <= 0) errors.printWeight = 'Peso da peça deve ser maior que 0';
    if (values.powerConsumption < 0) errors.powerConsumption = 'Potência não pode ser negativa';
    if (values.energyCost < 0) errors.energyCost = 'Custo de energia não pode ser negativo';
    if (values.printTimeHours < 0 || values.printTimeMinutes < 0) errors.printTime = 'Tempo não pode ser negativo';
    if (values.hourlyRate < 0) errors.hourlyRate = 'Valor hora não pode ser negativo';
    if (values.machineDepreciation < 0) errors.machineDepreciation = 'Depreciação não pode ser negativa';
    if (values.failureMargin < 0 || values.failureMargin > 100) errors.failureMargin = 'Margem deve estar entre 0-100%';
    if (values.profitMargin < 0) errors.profitMargin = 'Margem de lucro não pode ser negativa';
    if (values.postProcessingTime < 0) errors.postProcessingTime = 'Tempo não pode ser negativo';

    return { isValid: Object.keys(errors).length === 0, errors };
  }, []);

  return { validateValues };
};
