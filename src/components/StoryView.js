import React from 'react';

const StoryView = ({ title, story, moral, relatedIngredients, relatedInstructions }) => {
  return (
    <div className="story-view">
      <div className="story-content">
        <div className="story-header">
          <h1 className="story-title">{title}</h1>
          <div className="story-moral">
            <h3 className="moral-title">The Moral</h3>
            <p className="moral-text">{moral}</p>
          </div>
        </div>
        
        <div className="story-main">
          <div className="story-body">
            <div className="story-text">
              {story.map((paragraph, index) => (
                <p key={index} className="story-paragraph">{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Marginalia - Related Ingredients */}
      {relatedIngredients && (
        <div className="marginalia ingredients-marginalia">
          <h3 className="marginalia-title">Story Elements</h3>
          <ul className="marginalia-list">
            {relatedIngredients.map((element, index) => (
              <li key={index} className="marginalia-item">{element}</li>
            ))}
          </ul>
        </div>
      )}
      
      {/* Marginalia - Related Instructions */}
      {relatedInstructions && (
        <div className="marginalia instructions-marginalia">
          <h3 className="marginalia-title">Life Lessons</h3>
          <ol className="marginalia-list">
            {relatedInstructions.map((lesson, index) => (
              <li key={index} className="marginalia-item">{lesson}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

export default StoryView;
