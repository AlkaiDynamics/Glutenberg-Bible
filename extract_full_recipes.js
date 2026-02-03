const fs = require('fs');

// Read the text file
const content = fs.readFileSync('../The Glutenberg Bible_ Recipes and Knowledge for Exploring, Understanding, and Enjoying Gluten-Free Cuisine.txt', 'utf8');

// Read current JS recipes
const jsContent = fs.readFileSync('./src/data/recipes.js', 'utf8');
const jsTitleMatches = jsContent.match(/title:\s*"([^"]+)"/g);
const currentTitles = [];
if (jsTitleMatches) {
  jsTitleMatches.forEach(match => {
    const title = match.match(/"([^"]+)"/)[1];
    currentTitles.push(title);
  });
}

// Extract full recipes from text file
const lines = content.split('\n');
const recipes = [];
let currentRecipe = null;
let inIngredients = false;
let inInstructions = false;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  // Check if this is a recipe title
  if (line.includes('Gluten-Free') && !line.includes('Ingredients') && 
      !line.includes('Serves') && !line.includes('Preparation') &&
      (i < lines.length - 1)) {
    
    const nextLine = lines[i + 1].trim();
    const nextNextLine = lines[i + 2] ? lines[i + 2].trim() : '';
    
    // Check if the next lines indicate this is a recipe title
    if (nextLine.includes('Serves') || nextLine.includes('Ingredients') || 
        nextNextLine.includes('Serves') || nextNextLine.includes('Ingredients')) {
      
      // Save previous recipe if exists
      if (currentRecipe && currentRecipe.title) {
        recipes.push(currentRecipe);
      }
      
      // Start new recipe
      let title = line;
      if (title.endsWith(':')) {
        title = title.slice(0, -1);
      }
      
      currentRecipe = {
        title: title,
        serves: '',
        servingSize: '',
        ingredients: [],
        instructions: [],
        image: '',
        category: 'Quick & Easy',
        dietary: ['Gluten-Free']
      };
      
      inIngredients = false;
      inInstructions = false;
    }
  }
  
  // Extract serves information
  if (currentRecipe && line.toLowerCase().includes('serves')) {
    currentRecipe.serves = line.replace(/^[^:]*:\s*/, '');
  }
  
  // Extract serving size
  if (currentRecipe && line.toLowerCase().includes('serving size')) {
    currentRecipe.servingSize = line.replace(/^[^:]*:\s*/, '');
  }
  
  // Extract ingredients
  if (currentRecipe && (line.includes('Ingredients') || line.includes('For the'))) {
    inIngredients = true;
    inInstructions = false;
  }
  
  if (currentRecipe && inIngredients && line.startsWith('*')) {
    currentRecipe.ingredients.push(line);
  }
  
  // Extract instructions
  if (currentRecipe && (line.includes('Preparation') || line.includes('Method') || line.includes('Instructions'))) {
    inInstructions = true;
    inIngredients = false;
  }
  
  if (currentRecipe && inInstructions && line.length > 0 && !line.includes('Instructions') && !line.includes('Preparation') && !line.includes('Method')) {
    currentRecipe.instructions.push(line);
  }
  
  // End of recipe detection
  if (currentRecipe && line.includes('________________') && currentRecipe.ingredients.length > 0) {
    recipes.push(currentRecipe);
    currentRecipe = null;
    inIngredients = false;
    inInstructions = false;
  }
}

// Add the last recipe if it exists
if (currentRecipe && currentRecipe.title) {
  recipes.push(currentRecipe);
}

console.log(`Found ${recipes.length} recipes in text file`);

// Filter out recipes that are already in JS file
const missingRecipes = recipes.filter(recipe => !currentTitles.includes(recipe.title));

console.log(`Missing recipes to add: ${missingRecipes.length}`);

// Generate the missing recipes with proper IDs starting from 21
let nextId = 21;
const newRecipes = missingRecipes.map(recipe => {
  // Assign image based on title keywords
  let image = 'default.jpeg';
  if (recipe.title.toLowerCase().includes('bread')) image = 'bamama she nut slutter gliders.jpeg';
  else if (recipe.title.toLowerCase().includes('lasagna')) image = 'margpizza.jpeg';
  else if (recipe.title.toLowerCase().includes('wellington')) image = 'hamyorkshumshireville beef.jpeg';
  else if (recipe.title.toLowerCase().includes('paella')) image = 'sulalmon.jpeg';
  else if (recipe.title.toLowerCase().includes('muffins')) image = 'seeds of life parfait.jpeg';
  else if (recipe.title.toLowerCase().includes('chicken')) image = 'chicky tendies.jpeg';
  else if (recipe.title.toLowerCase().includes('cheesecake')) image = 'poo ding.jpeg';
  else if (recipe.title.toLowerCase().includes('crackers')) image = 'flapjack.jpeg';
  else if (recipe.title.toLowerCase().includes('tenders')) image = 'chicky tendies.jpeg';
  else if (recipe.title.toLowerCase().includes('ravioli')) image = 'pie rogi\'s.jpeg';
  else if (recipe.title.toLowerCase().includes('hummus')) image = 'hoomoos.jpeg';
  else if (recipe.title.toLowerCase().includes('shepherd')) image = 'sheppy pee.jpeg';
  else if (recipe.title.toLowerCase().includes('pierogi')) image = 'pie rogi\'s.jpeg';
  else if (recipe.title.toLowerCase().includes('caesar')) image = 'planiccottis.jpeg';
  else if (recipe.title.toLowerCase().includes('fish')) image = 'feesh and freedon.jpeg';
  else if (recipe.title.toLowerCase().includes('dip')) image = 'gma stew.jpeg';
  else if (recipe.title.toLowerCase().includes('stuffing')) image = 'gma stew.jpeg';
  
  // Assign category based on title keywords
  let category = 'Quick & Easy';
  if (recipe.title.toLowerCase().includes('lasagna') || recipe.title.toLowerCase().includes('wellington') || recipe.title.toLowerCase().includes('shepherd') || recipe.title.toLowerCase().includes('pot pie')) {
    category = 'Classic Dish';
  } else if (recipe.title.toLowerCase().includes('paella') || recipe.title.toLowerCase().includes('cheesecake') || recipe.title.toLowerCase().includes('sushi')) {
    category = 'Flex Zone';
  }
  
  return {
    id: nextId++,
    title: recipe.title,
    serves: recipe.serves || '4',
    servingSize: recipe.servingSize || '1 serving',
    ingredients: recipe.ingredients.length > 0 ? recipe.ingredients : ['* Ingredients to be added'],
    instructions: recipe.instructions.length > 0 ? recipe.instructions : ['* Instructions to be added'],
    image: image,
    category: category,
    dietary: ['Gluten-Free']
  };
});

console.log(`Generated ${newRecipes.length} new recipes with IDs 21-${nextId - 1}`);

// Create the JavaScript code for the new recipes
const newRecipesJS = newRecipes.map(recipe => {
  return `  {
    id: ${recipe.id},
    title: "${recipe.title}",
    serves: "${recipe.serves}",
    servingSize: "${recipe.servingSize}",
    ingredients: [
${recipe.ingredients.map(ing => `      "${ing}"`).join(',\n')}
    ],
    instructions: [
${recipe.instructions.map(inst => `      "${inst}"`).join(',\n')}
    ],
    image: "${recipe.image}",
    category: "${recipe.category}",
    dietary: ${JSON.stringify(recipe.dietary)}
  }`;
}).join(',\n');

// Write the new recipes to a file
fs.writeFileSync('./new_recipes.js', newRecipesJS);
console.log('New recipes written to new_recipes.js');

// Show the first few recipes as examples
console.log('\n=== FIRST 5 NEW RECIPES ===\n');
newRecipes.slice(0, 5).forEach(recipe => {
  console.log(`ID ${recipe.id}: ${recipe.title}`);
  console.log(`Category: ${recipe.category}`);
  console.log(`Image: ${recipe.image}`);
  console.log('---');
});
