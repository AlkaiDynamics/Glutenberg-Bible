import React, { useState } from 'react';
import RecipeCard from './RecipeCard';
import Filter from './Filter';

const RecipeList = ({ recipes }) => {
  const [filters, setFilters] = useState([]);

  const filteredRecipes = filters.length === 0
    ? recipes
    : recipes.filter(recipe =>
        filters.every(filter => recipe.dietary.includes(filter))
      );

  return (
    <div>
      <Filter filters={filters} onFilterChange={setFilters} />
      <div className="recipe-list">
        {filteredRecipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default RecipeList;