const fs = require('fs');

// Read the recipes file
const recipesData = fs.readFileSync('./src/data/recipes.js', 'utf8');

// Extract recipe IDs and basic info
const idMatches = recipesData.match(/id:\s*(\d+)/g);
const recipeCount = idMatches ? idMatches.length : 0;

console.log('=== RECIPE VERIFICATION REPORT ===\n');
console.log(`Total recipes found: ${recipeCount}`);
console.log(`Expected recipes: 69`);
console.log(`Missing recipes: ${69 - recipeCount}\n`);

// Extract all IDs
const ids = [];
if (idMatches) {
  idMatches.forEach(match => {
    const id = parseInt(match.split(':')[1].trim());
    ids.push(id);
  });
}

console.log('Recipe IDs found:', ids.sort((a, b) => a - b));

// Find missing IDs
const missingIds = [];
for (let i = 1; i <= 69; i++) {
  if (!ids.includes(i)) {
    missingIds.push(i);
  }
}

if (missingIds.length > 0) {
  console.log('\nMissing recipe IDs:', missingIds);
} else {
  console.log('\nAll recipe IDs 1-69 are present!');
}

// Check for duplicates
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length > 0) {
  console.log('\nDuplicate recipe IDs found:', [...new Set(duplicates)]);
} else {
  console.log('\nNo duplicate recipe IDs found.');
}

// Extract recipe titles for verification
const titleMatches = recipesData.match(/title:\s*"([^"]+)"/g);
const titles = [];
if (titleMatches) {
  titleMatches.forEach(match => {
    const title = match.match(/"([^"]+)"/)[1];
    titles.push(title);
  });
}

console.log('\n=== RECIPE TITLES ===');
titles.forEach((title, index) => {
  console.log(`${index + 1}. ${title}`);
});

// Check for duplicate titles
const duplicateTitles = titles.filter((title, index) => titles.indexOf(title) !== index);
if (duplicateTitles.length > 0) {
  console.log('\nDuplicate recipe titles found:', [...new Set(duplicateTitles)]);
} else {
  console.log('\nNo duplicate recipe titles found.');
}

console.log('\n=== VERIFICATION COMPLETE ===');
