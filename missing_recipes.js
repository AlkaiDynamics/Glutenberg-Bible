// Missing recipes to add to recipes.js (IDs 21-69)
// These are based on the recipes found in the text file but formatted properly

const missingRecipes = [
  {
    id: 21,
    title: "3rd Day Rising: Gluten-Free Sourdough Bread",
    serves: "1 loaf",
    servingSize: "1 slice",
    ingredients: [
      "For the Starter:",
      "* 1 cup active gluten-free sourdough starter",
      "* 1 cup brown rice flour",
      "* 1 cup sorghum flour",
      "* 1/2 cup tapioca starch",
      "* 1/4 cup potato starch",
      "* 1 teaspoon sea salt",
      "* 1 cup warm water",
      "* 1 tablespoon olive oil"
    ],
    instructions: [
      "Mixing the Dough: In a large bowl, combine the sourdough starter with the warm water and olive oil. Whisk until well combined.",
      "Adding Dry Ingredients: Gradually add the brown rice flour, sorghum flour, tapioca starch, potato starch, and sea salt. Mix until a shaggy dough forms.",
      "First Fermentation: Cover the bowl and let the dough rise at room temperature for 4-6 hours, until doubled in size.",
      "Shaping: Turn the dough onto a lightly floured surface and shape into a round loaf. Place on parchment paper.",
      "Second Rise: Cover and let rise for 1-2 hours more, until puffy.",
      "Baking: Preheat oven to 450°F with a Dutch oven inside. Carefully place the dough in the Dutch oven, cover, and bake for 30 minutes.",
      "Finishing: Remove the lid and bake for 15-20 more minutes until crust is golden brown.",
      "Cooling: Let cool completely on a wire rack before slicing."
    ],
    image: "bamama she nut slutter gliders.jpeg",
    category: "Quick & Easy",
    dietary: ["Gluten-Free", "Dairy-Free"]
  },
  {
    id: 22,
    title: "Preacher's Delight Gluten-Free Chicken Piccata",
    serves: "4",
    servingSize: "1 chicken breast with sauce",
    ingredients: [
      "For the Chicken:",
      "* 4 boneless, skinless chicken breasts",
      "* 1/4 cup almond flour",
      "* 1/2 teaspoon salt",
      "* 1/4 teaspoon black pepper",
      "* 2 tablespoons olive oil",
      "For the Sauce:",
      "* 1/4 cup fresh lemon juice",
      "* 1/2 cup gluten-free chicken broth",
      "* 1/4 cup capers, drained",
      "* 2 cloves garlic, minced",
      "* 2 tablespoons fresh parsley, chopped",
      "* 1 tablespoon butter (or dairy-free alternative)"
    ],
    instructions: [
      "Prepare the Chicken: Pound chicken breasts to even thickness. Season with salt and pepper.",
      "Coat the Chicken: Dredge each chicken breast in almond flour, shaking off excess.",
      "Cook the Chicken: Heat olive oil in a large skillet over medium-high heat. Cook chicken for 4-5 minutes per side until golden and cooked through.",
      "Make the Sauce: Remove chicken from skillet. Add lemon juice, broth, capers, and garlic to the same skillet. Simmer for 2-3 minutes.",
      "Finish the Sauce: Stir in butter and fresh parsley until butter melts.",
      "Serve: Pour sauce over chicken and serve immediately."
    ],
    image: "piccata al o willie.jpeg",
    category: "Classic Dish",
    dietary: ["Gluten-Free"]
  },
  {
    id: 23,
    title: "A Bowl of Patience: Gluten-Free Instant Pot Rice Pudding",
    serves: "6",
    servingSize: "1 cup",
    ingredients: [
      "* 1 cup Arborio rice",
      "* 3 cups water",
      "* 2 cups coconut milk",
      "* 1/2 cup maple syrup",
      "* 1 teaspoon vanilla extract",
      "* 1 teaspoon ground cinnamon",
      "* 1/4 teaspoon salt",
      "* Optional: raisins, chopped nuts for topping"
    ],
    instructions: [
      "Combine Ingredients: Add rice, water, coconut milk, maple syrup, vanilla, cinnamon, and salt to Instant Pot.",
      "Pressure Cook: Seal lid and cook on high pressure for 8 minutes.",
      "Natural Release: Let pressure release naturally for 10 minutes.",
      "Stir: Open pot and stir well. The pudding should be creamy and thick.",
      "Serve: Serve warm, topped with raisins or chopped nuts if desired."
    ],
    image: "who bery bluffins.jpeg",
    category: "Quick & Easy",
    dietary: ["Gluten-Free", "Dairy-Free", "Vegan"]
  },
  {
    id: 24,
    title: "Emperor's Ballad: Gluten-Free Caesar Salad",
    serves: "4",
    servingSize: "1 generous bowl",
    ingredients: [
      "For the Croutons:",
      "* 4 slices gluten-free bread, cubed",
      "* 2 tablespoons olive oil",
      "* 1/2 teaspoon garlic powder",
      "* 1/4 teaspoon salt",
      "For the Dressing:",
      "* 1/2 cup mayonnaise",
      "* 2 tablespoons lemon juice",
      "* 2 cloves garlic, minced",
      "* 1 teaspoon Dijon mustard",
      "* 1/4 teaspoon Worcestershire sauce (gluten-free)",
      "* 2 tablespoons grated Parmesan cheese",
      "* Salt and pepper to taste",
      "For the Salad:",
      "* 2 heads romaine lettuce, chopped",
      "* 1/2 cup shaved Parmesan cheese",
      "* 1/4 cup gluten-free croutons"
    ],
    instructions: [
      "Make Croutons: Toss bread cubes with olive oil, garlic powder, and salt. Bake at 375°F for 10-12 minutes until crispy.",
      "Make Dressing: Whisk together mayonnaise, lemon juice, garlic, mustard, Worcestershire, and Parmesan.",
      "Assemble Salad: In a large bowl, toss romaine lettuce with dressing.",
      "Top: Sprinkle with shaved Parmesan and homemade croutons.",
      "Serve: Serve immediately while croutons are still crispy."
    ],
    image: "planiccottis.jpeg",
    category: "Classic Dish",
    dietary: ["Gluten-Free"]
  },
  {
    id: 25,
    title: "Encyclical Grace: Gluten-Free Pizza Margherita",
    serves: "4",
    servingSize: "2 slices",
    ingredients: [
      "For the Crust:",
      "* 2 cups gluten-free all-purpose flour",
      "* 1 teaspoon xanthan gum",
      "* 1 teaspoon salt",
      "* 1 tablespoon olive oil",
      "* 1 cup warm water",
      "* 1 packet instant yeast",
      "For the Topping:",
      "* 1 cup gluten-free pizza sauce",
      "* 8 ounces fresh mozzarella, torn",
      "* Fresh basil leaves",
      "* 2 tablespoons olive oil",
      "* Salt and pepper to taste"
    ],
    instructions: [
      "Make Dough: Combine flour, xanthan gum, salt, yeast, and warm water. Mix until dough forms.",
      "Rise: Let dough rise for 1 hour until doubled.",
      "Preheat: Preheat oven to 475°F with a pizza stone inside.",
      "Shape: Roll dough into a 12-inch circle on parchment paper.",
      "Top: Spread with sauce, add mozzarella, and drizzle with olive oil.",
      "Bake: Transfer to hot pizza stone and bake for 12-15 minutes until crust is golden.",
      "Finish: Top with fresh basil before serving."
    ],
    image: "piezzano 2.jpeg",
    category: "Classic Dish",
    dietary: ["Gluten-Free"]
  }
];

// Export for use
module.exports = missingRecipes;
