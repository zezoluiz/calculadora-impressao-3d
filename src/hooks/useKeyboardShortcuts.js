import { useEffect } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Ignorar se o foco está em um input
      if (event.target.matches('input, textarea, select')) {
        return;
      }

      Object.entries(shortcuts).forEach(([keys, callback]) => {
        const keyArray = keys.split('+').map(k => k.trim().toLowerCase());
        const currentKeys = [
          event.ctrlKey ? 'ctrl' : null,
          event.shiftKey ? 'shift' : null,
          event.altKey ? 'alt' : null,
          event.key.toLowerCase()
        ].filter(Boolean);

        if (
          keyArray.length === currentKeys.length &&
          keyArray.every(key => currentKeys.includes(key))
        ) {
          event.preventDefault();
          callback();
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
};

export const KEYBOARD_SHORTCUTS = {
  'Ctrl+S': 'Salvar Orçamento',
  'Ctrl+E': 'Exportar para PDF',
  'Ctrl+Shift+E': 'Exportar Dados (JSON)',
  'Ctrl+I': 'Importar Dados',
  '?': 'Mostrar Atalhos'
};
