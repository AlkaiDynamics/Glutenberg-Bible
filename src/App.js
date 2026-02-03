import React from 'react';
import './App.css';
import recipes from './data/recipes';
import RecipeList from './components/RecipeList';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>The Glutenberg Bible</h1>
        <p>A web app Cookbook for Gluten-Free Delights</p>
      </header>
      <main>
        <RecipeList recipes={recipes} />
      </main>
    </div>
  );
}

export default App;
