import React from 'react';

const Filter = ({ filters, onFilterChange }) => {
  const dietaryOptions = ["Gluten-Free", "Dairy-Free", "Vegan", "Keto"];

  const handleChange = (option) => {
    const newFilters = filters.includes(option)
      ? filters.filter(f => f !== option)
      : [...filters, option];
    onFilterChange(newFilters);
  };

  return (
    <div className="filter">
      <h3>Filter by Dietary Needs:</h3>
      {dietaryOptions.map(option => (
        <label key={option}>
          <input
            type="checkbox"
            id={`filter-${option.toLowerCase().replace('-', '')}`}
            name={`dietary-${option.toLowerCase().replace('-', '')}`}
            checked={filters.includes(option)}
            onChange={() => handleChange(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
};

export default Filter;