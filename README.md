# Calculadora 3D Pro

Uma calculadora inteligente para precificação de projetos de impressão 3D, desenvolvida com React e Vite.

## ✨ Funcionalidades

- **Cálculo Automático**: Calcule custos de material, energia, mão de obra e depreciação
- **Margem de Lucro**: Configure margem de lucro personalizada
- **Histórico de Orçamentos**: Salve e gerencie seus orçamentos
- **Modo Escuro**: Interface adaptável para ambientes com pouca luz
- **Backup de Dados**: Exporte e importe configurações e histórico entre computadores
- **Interface Responsiva**: Funciona perfeitamente em desktop e dispositivos móveis

## 🚀 Como Usar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

### Build para Produção

```bash
npm run build
```

## 📊 Funcionalidades de Backup

### Exportar Dados

1. Clique no botão "Exportar Dados" na seção "Backup de Dados"
2. Um arquivo JSON será baixado automaticamente com todas as suas configurações e histórico
3. O arquivo terá o nome `calculadora-3d-backup-YYYY-MM-DD.json`

### Importar Dados

1. Clique no botão "Importar Dados" na seção "Backup de Dados"
2. Selecione o arquivo JSON de backup
3. Confirme a importação (isso substituirá suas configurações atuais)
4. Seus dados serão restaurados

### Estrutura do Arquivo de Backup

```json
{
  "config": {
    "filamentPrice": 120.00,
    "filamentWeight": 1000,
    "energyCost": 0.85,
    "powerConsumption": 300,
    "hourlyRate": 25.00
  },
  "history": [...],
  "darkMode": false,
  "exportDate": "2024-01-03T12:00:00.000Z",
  "version": "1.0"
}
```

## 🛠️ Tecnologias Utilizadas

- **React 19.2.0**: Framework JavaScript para interfaces
- **Vite**: Build tool e dev server
- **Tailwind CSS v4.1.18**: Framework CSS utilitário
- **Lucide React**: Biblioteca de ícones
- **ESLint**: Linting e formatação de código

## 📝 Licença

Este projeto é open source e está disponível sob a [Licença MIT](LICENSE).
