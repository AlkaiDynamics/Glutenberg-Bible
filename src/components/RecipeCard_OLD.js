import React from 'react';
import PhilosopherStoneView from './PhilosopherStoneView';

// Map recipe titles to available images - LOGICAL MATCHES
const getImageForRecipe = (title, recipeId) => {
  const imageMap = {
    // Banana bread -> use banana bread image (if available) or similar baked goods
    1: "Challah-art2.jpeg",
    // Lasagna -> vegetable pizza (Italian dishes)
    2: "vegetable-pizza-art1.jpeg", 
    // Beef Wellington -> beef wellington (exact match)
    3: "beef-wellington-art1.jpeg",
    // Seafood Paella -> paella (exact match)
    4: "paella-art1.jpeg",
    // Blueberry Muffins -> blueberry muffin (exact match)
    5: "blueberry-muffin-art.jpeg",
    // Chicken Parmesan -> chicken parm (exact match)
    6: "chicken-parm-art.jpeg",
    // Avocado Egg Salad -> avocado toast (similar avocado dish)
    7: "avocado+toast-art.jpeg",
    // Turkey Burgers -> turkey burger (exact match)
    8: "turkey-burger-art2.jpeg",
    // Vegan Cheesecake -> cheesecake (exact match)
    9: "cheesecake-art1.jpeg",
    // Herb Crackers -> homemade granola (similar snack)
    10: "homemade-granola-art1.jpeg",
    // Chicken Tenders -> chicken tenders (exact match)
    11: "chicken-tenders-art2.jpeg",
    // Ravioli -> ravioli (exact match)
    12: "ravioli-art1.jpeg",
    // Hummus and Veggie Platter -> hummus (exact match)
    13: "hummus-art1.jpeg",
    // Shepherd's Pie -> pasta bake (similar casserole)
    14: "Pasta-bake-art1.jpeg",
    // Pierogi -> pirogi (exact match)
    15: "pirogi-art1.jpeg",
    // Caesar Salad -> gardeners salad (similar salad)
    16: "gardeners-art1.jpeg",
    // Fish and Chips -> fish and chips (exact match)
    17: "fish-n-chips-art1.jpeg",
    // Spinach Artichoke Dip -> mushroom risotto (similar creamy dish)
    18: "mushroom-rissotto-art1.jpeg",
    // Stuffing -> stuffed pepper (similar stuffed dish)
    19: "stuffed-papper-art2.jpeg",
    // Sourdough Bread -> sourdough (exact match)
    20: "sourdough-art1.jpeg",
    // Chicken Piccata -> chicken piccata (exact match)
    21: "chicken-piccata-art1.jpeg",
    // Rice Pudding -> microwave cake (similar dessert)
    22: "microwave-cake-art.jpeg",
    // Caesar Salad -> gardeners salad (similar salad)
    23: "gardeners-art1.jpeg",
    // Pizza Margherita -> vegetable pizza (exact match)
    24: "vegetable-pizza-art1.jpeg",
    // Yule Log -> yule log (exact match)
    25: "yule-log-art1.jpeg",
    // Pancakes -> blueberry muffin (similar breakfast)
    26: "blueberry-muffin-art.jpeg",
    // Pad Thai -> pad thai (exact match)
    27: "Pad-Thai-art1.jpeg",
    // Buddha Bowl -> buddha bowl (exact match)
    28: "buddabowl-art.jpeg",
    // Sushi Rolls -> sushi (exact match)
    29: "sushi-art1.jpeg",
    // Meatloaf -> beef wellington (similar beef dish)
    30: "beef-wellington-art1.jpeg",
    // Chicken Pot Pie -> chicken pot pie (exact match)
    31: "chicken-pot-pie-art1.jpeg",
    // Lentil Soup -> lentil stew (similar soup)
    32: "lentil-stew-art1.jpeg",
    // Chocolate Chip Cookies -> choco chip cookie (exact match)
    33: "choco-chip-cookie-art1.jpeg",
    // Brownies -> choco chip cookie (similar chocolate dessert)
    34: "choco-chip-cookie-art1.jpeg",
    // Chicken Wings -> chicken tenders (similar chicken)
    35: "chicken-tenders-art2.jpeg",
    // Caprese Salad -> gardeners salad (similar salad)
    36: "gardeners-art1.jpeg",
    // Fish Tacos -> fish and chips (similar fish dish)
    37: "fish-n-chips-art1.jpeg",
    // Granola -> homemade granola (exact match)
    38: "homemade-granola-art1.jpeg",
    // Spring Rolls -> gyoza (similar Asian dish)
    39: "gyoza-art1.jpeg",
    // Quinoa Salad -> quinoa (exact match)
    40: "qinuoa-art1.jpeg",
    // Stuffed Bell Peppers -> stuffed pepper (exact match)
    41: "stuffed-pepper-art1.jpeg",
    // Mac and Cheese -> mac n cheese (exact match)
    42: "mac-n-cheese-art1.jpeg",
    // Minestrone Soup -> lentil stew (similar soup)
    43: "lentil-stew-art1.jpeg",
    // Chicken Noodle Soup -> chicken pot pie (similar chicken dish)
    44: "chicken-pot-pie-art1.jpeg",
    // Beef Tacos -> chicken tenders (similar meat dish)
    45: "chicken-tenders-art2.jpeg",
    // Chocolate Cake -> choco chip cookie (similar chocolate dessert)
    46: "choco-chip-cookie-art1.jpeg",
    // Apple Crisp -> fruit kababs (similar fruit dish)
    47: "fruit-kababs-art1.jpeg",
    // Banana Pancakes -> blueberry muffin (similar breakfast)
    48: "blueberry-muffin-art.jpeg",
    // Trail Mix -> snack balls (similar snack)
    49: "snack-balls-art1.jpeg",
    // Berry Smoothie -> mango sorbet (similar cold treat)
    50: "mango-sorbet-art1.jpeg",
    // Buffalo Chicken Dip -> chicken tenders (similar chicken)
    51: "chicken-tenders-art2.jpeg",
    // Cornbread -> homemade granola (similar grain dish)
    52: "homemade-granola-art1.jpeg",
    // Greek Salad -> gardeners salad (similar salad)
    53: "gardeners-art1.jpeg",
    // Stuffed Mushrooms -> mushroom risotto (similar mushroom dish)
    54: "mushroom-rissotto-art1.jpeg",
    // Energy Balls -> snack balls (exact match)
    55: "snack-balls-art1.jpeg",
    // Breakfast Burrito -> chicken tenders (similar filling)
    56: "chicken-tenders-art2.jpeg",
    // Eggplant Parmesan -> manicotti (similar Italian dish)
    57: "manicotti-art1.jpeg",
    // Peach Cobbler -> fruit kababs (similar fruit dish)
    58: "fruit-kababs-art1.jpeg",
    // Breakfast Casserole -> pasta bake (similar casserole)
    59: "Pasta-bake-art1.jpeg",
    // BBQ Pulled Pork -> beef wellington (similar meat dish)
    60: "beef-wellington-art1.jpeg",
    // Sweet Potato Fries -> homemade granola (similar side dish)
    61: "homemade-granola-art1.jpeg",
    // Caponata -> stuffed pepper (similar vegetable dish)
    62: "stuffed-pepper-art1.jpeg",
    // Baked Oatmeal -> blueberry muffin (similar breakfast)
    63: "blueberry-muffin-art.jpeg",
    // Chicken Enchiladas -> manicotti (similar wrapped dish)
    64: "manicotti-art1.jpeg",
    // Bruschetta -> gardeners salad (similar tomato dish)
    65: "gardeners-art1.jpeg",
    // Pumpkin Bread -> blueberry muffin (similar baked good)
    66: "blueberry-muffin-art.jpeg",
    // Hummus Variations -> hummus (exact match)
    67: "hummus-art1.jpeg",
    // Beef and Broccoli Stir-Fry -> chicken piccata (similar Asian dish)
    68: "chicken-piccata-art1.jpeg",
    // Default for others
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
    <div 
      className="recipe-card" 
      data-recipe-id={recipe.id}
      style={{
        background: '#fff8dc',
        border: '5px solid #d4af37',
        borderRadius: '8px',
        padding: '0',
        boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: '1fr 250px 250px',
        gap: '0',
        minHeight: '500px',
        maxWidth: '1200px',
        width: '100%',
        margin: '20px auto',
        fontFamily: 'Georgia, "Times New Roman", serif'
      }}
    >
      <div 
        className="recipe-content"
        style={{
          background: 'linear-gradient(135deg, #fff8dc 0%, #f9f3e9 100%)',
          padding: '20px',
          borderRight: '3px solid #d4af37',
          gridColumn: '1 / 2'
        }}
      >
        <div className="recipe-header">
          <h2>{recipe.title}</h2>
          <p className="serves">Serves: {recipe.serves}</p>
        </div>
        
        <div className="recipe-main">
          <div className="recipe-image">
            <img 
              src={`/images/${imageName}`} 
              alt={recipe.title} 
              onError={(e) => { 
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="image-placeholder" style={{display: 'none'}}>
              <div className="placeholder-icon">🍽️</div>
              <div className="placeholder-text">{recipe.title}</div>
            </div>
          </div>
          
          <div className="recipe-body">
            <div className="recipe-description">
              <p>{recipe.category} • {recipe.dietary.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Marginalia - Ingredients */}
      <div 
        className="marginalia ingredients-marginalia"
        style={{
          background: 'linear-gradient(135deg, #f9f3e9 0%, #f0e6d2 100%)',
          padding: '25px',
          borderRight: '3px solid #d4af37',
          position: 'relative',
          overflowY: 'auto',
          maxHeight: '500px',
          fontFamily: 'Georgia, "Times New Roman", serif',
          gridColumn: '2 / 3'
        }}
      >
        <h3 
          className="marginalia-title"
          style={{
            color: '#8b4513',
            fontSize: '1.4em',
            fontWeight: 'bold',
            marginBottom: '20px',
            textAlign: 'center',
            position: 'relative',
            fontFamily: 'Georgia, "Times New Roman", serif',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            borderBottom: '2px solid #d4af37',
            paddingBottom: '10px'
          }}
        >
          ❦ Ingredients
        </h3>
        <ul 
          className="marginalia-list"
          style={{
            listStyle: 'none',
            padding: '0',
            margin: '0'
          }}
        >
          {recipe.ingredients.map((ing, index) => (
            <li 
              key={index} 
              className="marginalia-item"
              style={{
                marginBottom: '15px',
                padding: '12px 15px',
                background: 'rgba(255, 255, 255, 0.8)',
                borderLeft: '4px solid #d4af37',
                borderRadius: '0 6px 6px 0',
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: '0.95em',
                color: '#654321',
                position: 'relative',
                lineHeight: '1.4',
                paddingLeft: '25px'
              }}
            >
              ✦ {ing}
            </li>
          ))}
        </ul>
      </div>
      
      {/* Marginalia - Instructions */}
      <div 
        className="marginalia instructions-marginalia"
        style={{
          background: 'linear-gradient(135deg, #f9f3e9 0%, #f0e6d2 100%)',
          padding: '25px',
          borderLeft: '3px solid #d4af37',
          position: 'relative',
          overflowY: 'auto',
          maxHeight: '500px',
          fontFamily: 'Georgia, "Times New Roman", serif',
          gridColumn: '3 / 4'
        }}
      >
        <h3 
          className="marginalia-title"
          style={{
            color: '#8b4513',
            fontSize: '1.4em',
            fontWeight: 'bold',
            marginBottom: '20px',
            textAlign: 'center',
            position: 'relative',
            fontFamily: 'Georgia, "Times New Roman", serif',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            borderBottom: '2px solid #d4af37',
            paddingBottom: '10px'
          }}
        >
          ❦ Instructions
        </h3>
        <ol 
          className="marginalia-list"
          style={{
            listStyle: 'none',
            padding: '0',
            margin: '0'
          }}
        >
          {recipe.instructions.map((step, index) => (
            <li 
              key={index} 
              className="marginalia-item"
              style={{
                marginBottom: '15px',
                padding: '12px 15px',
                background: 'rgba(255, 255, 255, 0.8)',
                borderLeft: '4px solid #d4af37',
                borderRadius: '0 6px 6px 0',
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: '0.95em',
                color: '#654321',
                position: 'relative',
                lineHeight: '1.4',
                paddingLeft: '25px'
              }}
            >
              ✦ {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecipeCard;