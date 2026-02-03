const fs = require('fs');

// Read the text file
const content = fs.readFileSync('../The Glutenberg Bible_ Recipes and Knowledge for Exploring, Understanding, and Enjoying Gluten-Free Cuisine.txt', 'utf8');

// Look for recipe titles by finding lines that contain "Gluten-Free" and are followed by ingredients or instructions
const lines = content.split('\n');
const recipeTitles = [];
let currentRecipe = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  // Look for recipe titles - they typically contain "Gluten-Free" and are followed by "Serves:" or "Ingredients:"
  if (line.includes('Gluten-Free') && !line.includes('Ingredients') && 
      !line.includes('Serves') && !line.includes('Preparation') &&
      (i < lines.length - 1)) {
    
    const nextLine = lines[i + 1].trim();
    const nextNextLine = lines[i + 2] ? lines[i + 2].trim() : '';
    
    // Check if the next lines indicate this is a recipe title
    if (nextLine.includes('Serves') || nextLine.includes('Ingredients') || 
        nextNextLine.includes('Serves') || nextNextLine.includes('Ingredients')) {
      
      // Clean up the title
      let title = line;
      if (title.endsWith(':')) {
        title = title.slice(0, -1);
      }
      
      // Avoid duplicates
      if (!recipeTitles.includes(title)) {
        recipeTitles.push(title);
      }
    }
  }
}

console.log('=== RECIPE TITLES FOUND ===\n');
recipeTitles.forEach((title, index) => {
  console.log(`${index + 1}. ${title}`);
});

console.log(`\nTotal recipes found: ${recipeTitles.length}`);

// Also try to find recipes by looking for specific patterns
console.log('\n=== SEARCHING FOR MORE RECIPES ===\n');

// Look for lines that might be recipe titles (contain common recipe words)
const recipeWords = ['Bread', 'Cake', 'Cookies', 'Salad', 'Soup', 'Chicken', 'Beef', 'Fish', 'Pizza', 'Pasta', 'Pie', 'Muffins', 'Burgers', 'Tenders', 'Ravioli', 'Hummus', 'Dip', 'Stuffing', 'Crackers', 'Cheesecake', 'Egg Salad', 'Paella', 'Wellington', 'Lasagna'];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  if (recipeWords.some(word => line.includes(word)) && 
      !line.includes('Ingredients') && !line.includes('Serves') && 
      !line.includes('Preparation') && line.length > 10 && line.length < 150) {
    
    // Check if this might be a recipe title by looking at surrounding lines
    const prevLine = i > 0 ? lines[i - 1].trim() : '';
    const nextLine = i < lines.length - 1 ? lines[i + 1].trim() : '';
    
    if ((prevLine.includes('*') || nextLine.includes('Serves') || nextLine.includes('Ingredients')) &&
        !recipeTitles.includes(line)) {
      console.log(`Found potential recipe: ${line}`);
      recipeTitles.push(line);
    }
  }
}

console.log(`\nFinal total recipes found: ${recipeTitles.length}`);
