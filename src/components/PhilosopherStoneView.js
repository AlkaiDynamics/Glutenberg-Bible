import React from 'react';

// Map recipe titles to available images
const getImageForRecipe = (title, recipeId) => {
  // For the Philosopher's Stone, use a special image
  return "mushroom-rissotto-art1.jpeg"; // Use a mystical-looking image
};

const PhilosopherStoneView = ({ recipe }) => {
  const imageName = getImageForRecipe(recipe.title, recipe.id);

  return (
    <div className="philosopher-stone-view" data-recipe-id="69">
      <div className="philosopher-content">
        <div className="philosopher-header">
          <h1>{recipe.title}</h1>
          <div className="philosopher-subtitle">
            <p>The Alchemical Art of Gluten-Free Transformation</p>
          </div>
        </div>
        
        <div className="philosopher-main">
          <div className="philosopher-image">
            <img src={`/images/${imageName}`} alt={recipe.title} />
            <div className="image-caption">
              <p>The ancient art of culinary transmutation</p>
            </div>
          </div>
          
          <div className="philosopher-body">
            <div className="philosopher-intro">
              <h2>The Alchemical Process</h2>
              <p>
                Just as the legendary Philosopher's Stone could transform base metals into gold, 
                this recipe transformer converts any dish into its gluten-free equivalent. 
                Master these principles, and you shall possess the power to make any recipe 
                accessible to those with gluten sensitivities.
              </p>
            </div>
            
            <div className="philosopher-principles">
              <h3>The Seven Principles of Gluten-Free Alchemy</h3>
              <div className="principles-grid">
                <div className="principle">
                  <span className="principle-number">1</span>
                  <h4>Analysis</h4>
                  <p>Identify all gluten-containing elements in the original recipe</p>
                </div>
                <div className="principle">
                  <span className="principle-number">2</span>
                  <h4>Substitution</h4>
                  <p>Replace wheat flour with appropriate gluten-free alternatives</p>
                </div>
                <div className="principle">
                  <span className="principle-number">3</span>
                  <h4>Binding</h4>
                  <p>Add structure through eggs, gums, or other binding agents</p>
                </div>
                <div className="principle">
                  <span className="principle-number">4</span>
                  <h4>Moisture</h4>
                  <p>Balance liquid content to prevent dryness</p>
                </div>
                <div className="principle">
                  <span className="principle-number">5</span>
                  <h4>Leavening</h4>
                  <p>Adjust rising agents for proper texture</p>
                </div>
                <div className="principle">
                  <span className="principle-number">6</span>
                  <h4>Flavor</h4>
                  <p>Enhance seasonings to compensate for flavor differences</p>
                </div>
                <div className="principle">
                  <span className="principle-number">7</span>
                  <h4>Refinement</h4>
                  <p>Test, adjust, and perfect the transformation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Marginalia - Transformation Ingredients */}
      <div className="marginalia ingredients-marginalia">
        <div
          className="marginalia-art"
          aria-hidden="true"
          style={{ backgroundImage: "url('/images/marginalia.jpeg')" }}
        />
        <div className="marginalia-content">
          <h3 className="marginalia-title">Alchemical Tools</h3>
          <ul className="marginalia-list">
            {recipe.ingredients.map((ing, index) => (
              <li key={index} className="marginalia-item">{ing}</li>
            ))}
          </ul>
        </div>
      </div>
      
      {/* Marginalia - Transformation Steps */}
      <div className="marginalia instructions-marginalia">
        <div
          className="marginalia-art"
          aria-hidden="true"
          style={{ backgroundImage: "url('/images/marginalia.jpeg')" }}
        />
        <div className="marginalia-content">
          <h3 className="marginalia-title">Sacred Steps</h3>
          <ol className="marginalia-list">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="marginalia-item">{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default PhilosopherStoneView;
