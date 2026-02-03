const fs = require('fs');

// Read the text file
const content = fs.readFileSync('../The Glutenberg Bible_ Recipes and Knowledge for Exploring, Understanding, and Enjoying Gluten-Free Cuisine.txt', 'utf8');

// Find recipe titles - they typically follow a pattern of being on their own line with a colon
// and contain "Gluten-Free" or are recipe names
const lines = content.split('\n');
const recipeTitles = [];
let inRecipeSection = false;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  // Check if we're in a recipe section
  if (line.includes('Recipes: The First Fruits') || line.includes('Quick & Easy:') || 
      line.includes('Classic Dish:') || line.includes('Flex Zone:')) {
    inRecipeSection = true;
    continue;
  }
  
  // Look for recipe titles - lines that contain "Gluten-Free" and end with a colon
  if (inRecipeSection && line.includes('Gluten-Free') && line.endsWith(':')) {
    const title = line.slice(0, -1); // Remove the colon
    recipeTitles.push(title);
  }
  
  // Also look for recipe titles that might not have "Gluten-Free" but are clearly recipes
  if (inRecipeSection && !line.includes('Gluten-Free') && line.endsWith(':') && 
      !line.includes('Ingredients') && !line.includes('Preparation') && 
      !line.includes('Serves') && !line.includes('Serving') && 
      line.length > 10 && line.length < 100) {
    // Check if it looks like a recipe title (has common recipe words)
    if (line.includes('Cake') || line.includes('Bread') || line.includes('Cookies') ||
        line.includes('Salad') || line.includes('Soup') || line.includes('Chicken') ||
        line.includes('Beef') || line.includes('Fish') || line.includes('Pizza') ||
        line.includes('Pasta') || line.includes('Pie') || line.includes('Muffins')) {
      const title = line.slice(0, -1); // Remove the colon
      recipeTitles.push(title);
    }
  }
}

console.log('=== RECIPE TITLES FOUND IN TEXT FILE ===\n');
recipeTitles.forEach((title, index) => {
  console.log(`${index + 1}. ${title}`);
});

console.log(`\nTotal recipes found: ${recipeTitles.length}`);
console.log(`Expected recipes: 69`);
console.log(`Missing from current JS file: ${69 - recipeTitles.length}`);

// Also check what recipes we currently have in the JS file
const jsContent = fs.readFileSync('./src/data/recipes.js', 'utf8');
const jsTitleMatches = jsContent.match(/title:\s*"([^"]+)"/g);
const currentTitles = [];
if (jsTitleMatches) {
  jsTitleMatches.forEach(match => {
    const title = match.match(/"([^"]+)"/)[1];
    currentTitles.push(title);
  });
}

console.log('\n=== CURRENT RECIPES IN JS FILE ===\n');
currentTitles.forEach((title, index) => {
  console.log(`${index + 1}. ${title}`);
});

// Find recipes that are in text file but not in JS file
const missingRecipes = recipeTitles.filter(title => !currentTitles.includes(title));
console.log(`\n=== RECIPES TO ADD (found in text file, missing from JS file) ===\n`);
missingRecipes.forEach((title, index) => {
  console.log(`${index + 1}. ${title}`);
});

console.log(`\nRecipes to add: ${missingRecipes.length}`);
