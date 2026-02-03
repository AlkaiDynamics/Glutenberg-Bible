import React from 'react';

const EducationalView = ({ title, content, ingredients, instructions }) => {
  return (
    <div className="educational-view">
      <div className="educational-content">
        <div className="educational-header">
          <h1>{title}</h1>
        </div>
        
        <div className="educational-main">
          <div className="educational-body">
            <div className="educational-text">
              {content.map((paragraph, index) => (
                <p key={index} className="educational-paragraph">{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Marginalia - Ingredients */}
      {ingredients && (
        <div className="marginalia ingredients-marginalia">
          <h3 className="marginalia-title">Key Ingredients</h3>
          <ul className="marginalia-list">
            {ingredients.map((ing, index) => (
              <li key={index} className="marginalia-item">{ing}</li>
            ))}
          </ul>
        </div>
      )}
      
      {/* Marginalia - Instructions */}
      {instructions && (
        <div className="marginalia instructions-marginalia">
          <h3 className="marginalia-title">Instructions</h3>
          <ol className="marginalia-list">
            {instructions.map((step, index) => (
              <li key={index} className="marginalia-item">{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

export default EducationalView;
