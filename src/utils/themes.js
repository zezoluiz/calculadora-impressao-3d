export const THEMES = {
  light: {
    name: 'Claro',
    bg: 'bg-slate-50',
    text: 'text-slate-800',
    textMuted: 'text-slate-500',
    border: 'border-slate-200',
    card: 'bg-white',
    input: 'bg-slate-100 border-slate-200 text-slate-800',
    hover: 'hover:bg-slate-100'
  },
  dark: {
    name: 'Escuro',
    bg: 'bg-slate-900',
    text: 'text-slate-100',
    textMuted: 'text-slate-400',
    border: 'border-slate-700',
    card: 'bg-slate-800',
    input: 'bg-slate-700 border-slate-600 text-slate-100',
    hover: 'hover:bg-slate-700'
  },
  ocean: {
    name: 'Oceano',
    bg: 'bg-blue-50',
    text: 'text-blue-900',
    textMuted: 'text-blue-600',
    border: 'border-blue-200',
    card: 'bg-white border-blue-100',
    input: 'bg-blue-50 border-blue-200 text-blue-900',
    hover: 'hover:bg-blue-100'
  },
  forest: {
    name: 'Floresta',
    bg: 'bg-green-50',
    text: 'text-green-900',
    textMuted: 'text-green-600',
    border: 'border-green-200',
    card: 'bg-white border-green-100',
    input: 'bg-green-50 border-green-200 text-green-900',
    hover: 'hover:bg-green-100'
  },
  sunset: {
    name: 'Pôr do Sol',
    bg: 'bg-orange-50',
    text: 'text-orange-900',
    textMuted: 'text-orange-600',
    border: 'border-orange-200',
    card: 'bg-white border-orange-100',
    input: 'bg-orange-50 border-orange-200 text-orange-900',
    hover: 'hover:bg-orange-100'
  },
  purple: {
    name: 'Roxo',
    bg: 'bg-purple-50',
    text: 'text-purple-900',
    textMuted: 'text-purple-600',
    border: 'border-purple-200',
    card: 'bg-white border-purple-100',
    input: 'bg-purple-50 border-purple-200 text-purple-900',
    hover: 'hover:bg-purple-100'
  }
};

export const DARK_THEMES = {
  darkOcean: {
    name: 'Oceano Escuro',
    bg: 'bg-slate-950',
    text: 'text-blue-50',
    textMuted: 'text-blue-300',
    border: 'border-blue-900',
    card: 'bg-blue-950',
    input: 'bg-blue-900 border-blue-800 text-blue-50',
    hover: 'hover:bg-blue-900'
  },
  darkForest: {
    name: 'Floresta Escura',
    bg: 'bg-slate-950',
    text: 'text-green-50',
    textMuted: 'text-green-300',
    border: 'border-green-900',
    card: 'bg-green-950',
    input: 'bg-green-900 border-green-800 text-green-50',
    hover: 'hover:bg-green-900'
  }
};

export const getAllThemes = () => ({ ...THEMES, ...DARK_THEMES });
