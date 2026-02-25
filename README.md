# FitnessProgressTracker Component

## Overview
Riutilizzabile componente React per tracciare progressi fitness con grafici interattivi.

## Installazione
```bash
npm install react-chartjs-2 chart.js prop-types
```

## Utilizzo
```jsx
import FitnessProgressTracker from './FitnessProgressTracker';

function App() {
  const initialData = [
    { date: '2023-01-01', weight: 75, muscle_mass: 40, body_fat: 20 },
    // Altri dati...
  ];

  return (
    <FitnessProgressTracker 
      initialMetrics={initialData}
      categories={['Weight', 'Muscle Mass', 'Body Fat']}
      timeframe="monthly"
    />
  );
}
```

## Proprietà
- `initialMetrics`: Array di metriche iniziali
- `categories`: Categorie di tracciamento
- `timeframe`: Periodo di visualizzazione

## Dipendenze
- React
- Chart.js
- prop-types

## Licenza
MIT
```