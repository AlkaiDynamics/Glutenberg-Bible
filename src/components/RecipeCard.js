import React from 'react';
import PhilosopherStoneView from './PhilosopherStoneView';

// Map recipe titles to available images - LOGICAL MATCHES
const getImageForRecipe = (title, recipeId) => {
  const imageMap = {
    // Recipe 1: Banana Bread -> EXACT MATCH AVAILABLE
    1: "banana-bread-art.png",
    
    // Recipe 2: Lasagna -> EXACT MATCH AVAILABLE  
    2: "lasagna-art1.jpeg",
    
    // Recipe 3: Beef Wellington -> EXACT MATCH AVAILABLE
    3: "beef-wellington-art1.jpeg",
    
    // Recipe 4: Seafood Paella -> EXACT MATCH AVAILABLE
    4: "paella-art1.jpeg",
    
    // Recipe 5: Blueberry Muffins -> EXACT MATCH AVAILABLE
    5: "blueberry-muffin-art.jpeg",
    
    // Recipe 6: Chicken Parmesan -> EXACT MATCH AVAILABLE
    6: "chicken-parm-art.jpeg",
    
    // Recipe 7: Avocado Egg Salad -> Best match: avocado toast
    7: "avocado+toast-art.jpeg",
    
    // Recipe 8: Turkey Burgers -> EXACT MATCH AVAILABLE
    8: "turkey-burger-art2.jpeg",
    
    // Recipe 9: Vegan Cheesecake -> EXACT MATCH AVAILABLE
    9: "cheesecake-art1.jpeg",
    
    // Recipe 10: Herb Crackers -> Best match: granola (crunchy snack)
    10: "homemade-granola-art1.jpeg",
    
    // Recipe 11: Chicken Tenders -> EXACT MATCH AVAILABLE
    11: "chicken-tenders-art2.jpeg",
    
    // Recipe 12: Ravioli -> EXACT MATCH AVAILABLE
    12: "ravioli-art1.jpeg",
    
    // Recipe 13: Hummus and Veggie Platter -> EXACT MATCH AVAILABLE
    13: "hummus-art1.jpeg",
    
    // Recipe 14: Shepherd's Pie -> Best match: pasta bake (casserole)
    14: "Pasta-bake-art1.jpeg",
    
    // Recipe 15: Pierogi -> EXACT MATCH AVAILABLE
    15: "pirogi-art1.jpeg",
    
    // Recipe 16: Caesar Salad -> Best match: gardeners salad
    16: "gardeners-art1.jpeg",
    
    // Recipe 17: Fish and Chips -> EXACT MATCH AVAILABLE
    17: "fish-n-chips-art1.jpeg",
    
    // Recipe 18: Spinach Artichoke Dip -> Best match: mushroom risotto (creamy)
    18: "mushroom-rissotto-art1.jpeg",
    
    // Recipe 19: Stuffing -> Best match: stuffed pepper
    19: "stuffed-papper-art2.jpeg",
    
    // Recipe 20: Sourdough Bread -> EXACT MATCH AVAILABLE
    20: "sourdough-art1.jpeg",
    
    // Recipe 21: Chicken Piccata -> EXACT MATCH AVAILABLE
    21: "chicken-piccata-art1.jpeg",
    
    // Recipe 22: Rice Pudding -> Best match: microwave cake (dessert)
    22: "microwave-cake-art.jpeg",
    
    // Recipe 23: Caesar Salad -> Best match: gardeners salad
    23: "gardeners-art1.jpeg",
    
    // Recipe 24: Pizza Margherita -> Best match: vegetable pizza
    24: "vegetable-pizza-art1.jpeg",
    
    // Recipe 25: Yule Log -> EXACT MATCH AVAILABLE
    25: "yule-log-art1.jpeg",
    
    // Recipe 26: Pancakes -> Best match: flapjack (breakfast)
    26: "flapjack-art1.jpeg",
    
    // Recipe 27: Pad Thai -> EXACT MATCH AVAILABLE
    27: "Pad-Thai-art1.jpeg",
    
    // Recipe 28: Buddha Bowl -> EXACT MATCH AVAILABLE
    28: "buddabowl-art.jpeg",
    
    // Recipe 29: Sushi Rolls -> EXACT MATCH AVAILABLE
    29: "sushi-art1.jpeg",
    
    // Recipe 30: Meatloaf -> Best match: beef wellington (beef dish)
    30: "beef-wellington-art1.jpeg",
    
    // Recipe 31: Chicken Pot Pie -> EXACT MATCH AVAILABLE
    31: "chicken-pot-pie-art1.jpeg",
    
    // Recipe 32: Lentil Soup -> Best match: lentil stew (soup)
    32: "lentil-stew-art1.jpeg",
    
    // Recipe 33: Chocolate Chip Cookies -> EXACT MATCH AVAILABLE
    33: "choco-chip-cookie-art1.jpeg",
    
    // Recipe 34: Brownies -> Best match: chocolate chip cookies (chocolate dessert)
    34: "choco-chip-cookie-art1.jpeg",
    
    // Recipe 35: Chicken Wings -> Best match: chicken tenders (chicken dish)
    35: "chicken-tenders-art2.jpeg",
    
    // Recipe 36: Caprese Salad -> Best match: gardeners salad
    36: "gardeners-art1.jpeg",
    
    // Recipe 37: Fish Tacos -> Best match: fish and chips (fish dish)
    37: "fish-n-chips-art1.jpeg",
    
    // Recipe 38: Granola -> EXACT MATCH AVAILABLE
    38: "homemade-granola-art1.jpeg",
    
    // Recipe 39: Spring Rolls -> Best match: gyoza (Asian appetizer)
    39: "gyoza-art1.jpeg",
    
    // Recipe 40: Quinoa Salad -> EXACT MATCH AVAILABLE
    40: "qinuoa-art1.jpeg",
    
    // Recipe 41: Stuffed Bell Peppers -> EXACT MATCH AVAILABLE
    41: "stuffed-pepper-art1.jpeg",
    
    // Recipe 42: Mac and Cheese -> EXACT MATCH AVAILABLE
    42: "mac-n-cheese-art1.jpeg",
    
    // Recipe 43: Minestrone Soup -> Best match: lentil stew (soup)
    43: "lentil-stew-art1.jpeg",
    
    // Recipe 44: Chicken Noodle Soup -> Best match: chicken pot pie (chicken dish)
    44: "chicken-pot-pie-art1.jpeg",
    
    // Recipe 45: Beef Tacos -> Best match: chicken tenders (meat dish)
    45: "chicken-tenders-art2.jpeg",
    
    // Recipe 46: Chocolate Cake -> Best match: chocolate chip cookies (chocolate dessert)
    46: "choco-chip-cookie-art1.jpeg",
    
    // Recipe 47: Apple Crisp -> Best match: fruit kababs (fruit dessert)
    47: "fruit-kababs-art1.jpeg",
    
    // Recipe 48: Banana Pancakes -> Best match: banana bread (banana dish)
    48: "banana-bread-art.png",
    
    // Recipe 49: Trail Mix -> Best match: snack balls (snack)
    49: "snack-balls-art1.jpeg",
    
    // Recipe 50: Berry Smoothie -> Best match: mango sorbet (cold treat)
    50: "mango-sorbet-art1.jpeg",
    
    // Recipe 51: Buffalo Chicken Dip -> Best match: chicken tenders (chicken dish)
    51: "chicken-tenders-art2.jpeg",
    
    // Recipe 52: Cornbread -> Best match: homemade granola (grain dish)
    52: "homemade-granola-art1.jpeg",
    
    // Recipe 53: Greek Salad -> Best match: gardeners salad
    53: "gardeners-art1.jpeg",
    
    // Recipe 54: Stuffed Mushrooms -> Best match: mushroom risotto (mushroom dish)
    54: "mushroom-rissotto-art1.jpeg",
    
    // Recipe 55: Energy Balls -> EXACT MATCH AVAILABLE
    55: "snack-balls-art1.jpeg",
    
    // Recipe 56: Breakfast Burrito -> Best match: chicken tenders (filling dish)
    56: "chicken-tenders-art2.jpeg",
    
    // Recipe 57: Eggplant Parmesan -> Best match: manicotti (Italian dish)
    57: "manicotti-art1.jpeg",
    
    // Recipe 58: Peach Cobbler -> Best match: fruit kababs (fruit dessert)
    58: "fruit-kababs-art1.jpeg",
    
    // Recipe 59: Breakfast Casserole -> Best match: pasta bake (casserole)
    59: "Pasta-bake-art1.jpeg",
    
    // Recipe 60: BBQ Pulled Pork -> Best match: beef wellington (meat dish)
    60: "beef-wellington-art1.jpeg",
    
    // Recipe 61: Sweet Potato Fries -> Best match: homemade granola (side dish)
    61: "homemade-granola-art1.jpeg",
    
    // Recipe 62: Caponata -> Best match: stuffed pepper (vegetable dish)
    62: "stuffed-pepper-art1.jpeg",
    
    // Recipe 63: Baked Oatmeal -> Best match: flapjack (breakfast)
    63: "flapjack-art1.jpeg",
    
    // Recipe 64: Chicken Enchiladas -> Best match: manicotti (wrapped dish)
    64: "manicotti-art1.jpeg",
    
    // Recipe 65: Bruschetta -> Best match: gardeners salad (tomato dish)
    65: "gardeners-art1.jpeg",
    
    // Recipe 66: Pumpkin Bread -> Best match: banana bread (baked good)
    66: "banana-bread-art.png",
    
    // Recipe 67: Hummus Variations -> EXACT MATCH AVAILABLE
    67: "hummus-art1.jpeg",
    
    // Recipe 68: Beef and Broccoli Stir-Fry -> Best match: chicken piccata (Asian dish)
    68: "chicken-piccata-art1.jpeg",
  };
  
  return imageMap[recipeId] || "sourdough-art1.jpeg"; // Default to sourdough
};

const RecipeCard = ({ recipe }) => {
  // Use special view for Philosopher's Stone recipe
  if (recipe.id === 69) {
    return <PhilosopherStoneView recipe={recipe} />;
  }

  const imageName = getImageForRecipe(recipe.title, recipe.id);
  
  return (
    <div className="recipe-card" data-recipe-id={recipe.id}>
      {/* Main Content */}
      <div className="recipe-content">
        <div className="recipe-header">
          <h2>{recipe.title}</h2>
          <p className="serves">Serves: {recipe.serves}</p>
        </div>
        
        <div className="recipe-main">
          <div className="recipe-image-container">
            <div className="recipe-image">
              <img
                src={`/images/${imageName}`}
                alt={recipe.title}
                onError={(e) => {
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) {
                    e.target.nextSibling.style.display = 'flex';
                  }
                }}
              />
              <div className="image-placeholder">
                <div className="placeholder-icon">🍽️</div>
                <div className="placeholder-text">{recipe.title}</div>
              </div>
            </div>
            
            <div className="recipe-meta">
              <p className="recipe-category">{recipe.category}</p>
              <div className="dietary-tags">
                {recipe.dietary.map((diet, idx) => (
                  <span key={idx} className="dietary-tag">{diet}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients Marginalia */}
      <div className="marginalia ingredients-marginalia">
        <div className="marginalia-art" aria-hidden="true" />
        <div className="marginalia-content">
          <h3 className="marginalia-title">❦ Ingredients</h3>
          <ul className="marginalia-list">
            {recipe.ingredients.map((ing, index) => (
              <li key={index} className="marginalia-item">
                <span className="ingredient-bullet">✦</span>
                <span className="ingredient-text">{ing}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Instructions Marginalia */}
      <div className="marginalia instructions-marginalia">
        <div className="marginalia-art" aria-hidden="true" />
        <div className="marginalia-content">
          <h3 className="marginalia-title">❦ Instructions</h3>
          <ol className="marginalia-list">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="marginalia-item">
                <span className="step-number">{index + 1}.</span>
                <span className="step-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      
      {/* Transformation Tool (Conditional) */}
      {recipe.id === 69 && (
        <div className="transformation-tool">
          <div className="transformation-content">
            <h3>✨ Recipe Transformation</h3>
            <div className="transformation-controls">
              <button className="transform-btn">Transform to Gluten-Free</button>
              <button className="transform-btn">Make it Vegan</button>
              <button className="transform-btn">Make it Keto</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeCard;
