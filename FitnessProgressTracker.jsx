```jsx
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Line } from 'react-chartjs-2';
import './FitnessProgressTracker.css';

const FitnessProgressTracker = ({ 
  initialMetrics = [], 
  categories = ['Weight', 'Muscle Mass', 'Body Fat'],
  timeframe = 'monthly'
}) => {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  const chartData = {
    labels: metrics.map(m => m.date),
    datasets: [{
      label: selectedCategory,
      data: metrics.map(m => m[selectedCategory.toLowerCase().replace(' ', '_')]),
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: `${selectedCategory} Progress` }
    }
  };

  const addMetric = (newMetric) => {
    setMetrics([...metrics, newMetric]);
  };

  return (
    <div className="fitness-progress-tracker">
      <div className="category-selector">
        {categories.map(category => (
          <button 
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? 'active' : ''}
          >
            {category}
          </button>
        ))}
      </div>
      
      <Line data={chartData} options={chartOptions} />
      
      <div className="metric-input">
        <input 
          type="date" 
          placeholder="Date" 
          id="metricDate"
        />
        <input 
          type="number" 
          placeholder={`${selectedCategory} Value`} 
          id="metricValue"
        />
        <button onClick={() => {
          const date = document.getElementById('metricDate').value;
          const value = document.getElementById('metricValue').value;
          addMetric({
            date, 
            [selectedCategory.toLowerCase().replace(' ', '_')]: parseFloat(value)
          });
        }}>
          Add Metric
        </button>
      </div>
    </div>
  );
};

FitnessProgressTracker.propTypes = {
  initialMetrics: PropTypes.arrayOf(PropTypes.shape({
    date: PropTypes.string.isRequired,
    weight: PropTypes.number,
    muscle_mass: PropTypes.number,
    body_fat: PropTypes.number
  })),
  categories: PropTypes.arrayOf(PropTypes.string),
  timeframe: PropTypes.oneOf(['daily', 'weekly', 'monthly', 'yearly'])
};

export default FitnessProgressTracker;
```