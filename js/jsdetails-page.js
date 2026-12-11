const allDetailRecipes = {
  1: {
    name: "Grilled Chicken & Rice Bowl",
    category: "Chicken",
    cuisine: "Mediterranean Bowl",
    description: "Lean chicken breast with brown rice and steamed broccoli.",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    caloriesPerServing: 520,
    protein: 45, carbs: 48, fat: 14, fiber: 6, sugar: 3,
    gallery: ["Assets/ricetop.jpg", "Assets/chickenriceside.jpg", "Assets/ingredients.jpg"],
    ingredients: [
      { name: "Chicken breast", amount: 180, unit: "g" },
      { name: "Cooked brown rice", amount: 150, unit: "g" },
      { name: "Steamed broccoli", amount: 100, unit: "g" },
      { name: "Olive oil", amount: 10, unit: "ml" }
    ],
    steps: [
      "Season chicken and cook for 6-7 minutes per side.",
      "Serve over brown rice with steamed broccoli."
    ]
  },
  2: {
    name: "Chickpea & Cucumber Salad",
    category: "Vegetarian",
    cuisine: "Mediterranean",
    description: "Fresh salad with chickpeas, cucumber, and light lemon dressing.",
    prepTime: "10 minutes",
    cookTime: "0 minutes",
    caloriesPerServing: 390,
    protein: 15, carbs: 46, fat: 15, fiber: 10, sugar: 5,
    gallery: ["Assets/chickpeasalad.jpg", "Assets/vege.jpg", "Assets/healthy.jpg"],
    ingredients: [
      { name: "Cooked chickpeas", amount: 180, unit: "g" },
      { name: "Cucumber", amount: 120, unit: "g" },
      { name: "Lemon juice", amount: 20, unit: "ml" },
      { name: "Olive oil", amount: 10, unit: "ml" }
    ],
    steps: [
      "Dice cucumber and rinse chickpeas.",
      "Mix lemon juice, olive oil, and toss everything together."
    ]
  },
  3: {
    name: "Baked Salmon & Sweet Potato",
    category: "Seafood",
    cuisine: "Modern Healthy",
    description: "Oven-baked salmon fillet with roasted sweet potato wedges.",
    prepTime: "25 minutes",
    cookTime: "20 minutes",
    caloriesPerServing: 560,
    protein: 38, carbs: 44, fat: 24, fiber: 7, sugar: 8,
    gallery: ["Assets/salmon.jpg", "Assets/seafood.jpg", "Assets/healthy.jpg"],
    ingredients: [
      { name: "Salmon fillet", amount: 170, unit: "g" },
      { name: "Sweet potato", amount: 160, unit: "g" },
      { name: "Olive oil", amount: 12, unit: "ml" },
      { name: "Lemon wedges", amount: 30, unit: "g" }
    ],
    steps: [
      "Bake sweet potato wedges with oil first.",
      "Add salmon and bake until cooked through, then serve with lemon."
    ]
  },
  4: {
    name: "Greek Yogurt Berry Parfait",
    category: "Dessert",
    cuisine: "Breakfast / Dessert",
    description: "Creamy yogurt layered with fresh berries and rolled oats.",
    prepTime: "5 minutes",
    cookTime: "0 minutes",
    caloriesPerServing: 280,
    protein: 20, carbs: 32, fat: 7, fiber: 5, sugar: 11,
    gallery: ["Assets/dessert.jpg", "Assets/apples.jpg", "Assets/healthy.jpg"],
    ingredients: [
      { name: "Greek yogurt", amount: 200, unit: "g" },
      { name: "Mixed berries", amount: 90, unit: "g" },
      { name: "Rolled oats", amount: 35, unit: "g" },
      { name: "Honey", amount: 10, unit: "g" }
    ],
    steps: [
      "Layer Greek yogurt, berries, oats, and honey in a bowl or glass.",
      "Repeat layers and serve cold."
    ]
  },
  5: {
    name: "Garlic Chicken Stir-Fry",
    category: "Chicken",
    cuisine: "Asian Inspired",
    description: "Quick skillet chicken with bell peppers and garlic sauce.",
    prepTime: "18 minutes",
    cookTime: "10 minutes",
    caloriesPerServing: 470,
    protein: 42, carbs: 28, fat: 19, fiber: 4, sugar: 6,
    gallery: ["Assets/Chick.jpg", "Assets/chick_rice_bowl.jpg", "Assets/ingredients.jpg"],
    ingredients: [
      { name: "Chicken breast strips", amount: 180, unit: "g" },
      { name: "Bell peppers", amount: 120, unit: "g" },
      { name: "Garlic cloves", amount: 10, unit: "g" },
      { name: "Sesame or olive oil", amount: 12, unit: "ml" }
    ],
    steps: [
      "Cook garlic and chicken strips in oil until done.",
      "Add bell peppers and stir until tender."
    ]
  },
  6: {
    name: "Lentil & Tomato Soup",
    category: "Vegetarian",
    cuisine: "Middle Eastern",
    description: "Warm lentil soup simmered with tomatoes, onions, and herbs.",
    prepTime: "30 minutes",
    cookTime: "25 minutes",
    caloriesPerServing: 340,
    protein: 18, carbs: 50, fat: 7, fiber: 12, sugar: 6,
    gallery: ["Assets/soup.jpg", "Assets/vege.jpg", "Assets/chickpeasalad.jpg"],
    ingredients: [
      { name: "Red or brown lentils", amount: 120, unit: "g" },
      { name: "Crushed tomatoes", amount: 200, unit: "g" },
      { name: "Onion", amount: 80, unit: "g" },
      { name: "Olive oil", amount: 10, unit: "ml" }
    ],
    steps: [
      "Cook onion in oil until soft.",
      "Add lentils, tomatoes, and herbs, then simmer until tender."
    ]
  },
  7: {
    name: "Tuna & White Bean Bowl",
    category: "Seafood",
    cuisine: "Mediterranean",
    description: "Fast protein bowl with tuna, white beans, greens, and olive oil.",
    prepTime: "12 minutes",
    cookTime: "0 minutes",
    caloriesPerServing: 410,
    protein: 36, carbs: 34, fat: 13, fiber: 9, sugar: 2,
    gallery: ["Assets/Tuna.jpg", "Assets/seafood.jpg", "Assets/salmon.jpg"],
    ingredients: [
      { name: "Drained tuna", amount: 140, unit: "g" },
      { name: "White beans", amount: 130, unit: "g" },
      { name: "Mixed salad greens", amount: 80, unit: "g" },
      { name: "Olive oil", amount: 10, unit: "ml" }
    ],
    steps: [
      "Put greens in a bowl and top with tuna and white beans.",
      "Drizzle with olive oil and serve."
    ]
  },
  8: {
    name: "Baked Cinnamon Apples",
    category: "Dessert",
    cuisine: "Comfort Dessert",
    description: "Soft baked apple slices dusted with cinnamon and oats.",
    prepTime: "22 minutes",
    cookTime: "18 minutes",
    caloriesPerServing: 240,
    protein: 4, carbs: 44, fat: 6, fiber: 7, sugar: 22,
    gallery: ["Assets/apples.jpg", "Assets/dessert.jpg", "Assets/healthy.jpg"],
    ingredients: [
      { name: "Apples", amount: 200, unit: "g" },
      { name: "Rolled oats", amount: 30, unit: "g" },
      { name: "Ground cinnamon", amount: 5, unit: "g" },
      { name: "Coconut or olive oil", amount: 8, unit: "ml" }
    ],
    steps: [
      "Mix sliced apples with cinnamon and oil.",
      "Top with rolled oats and bake until soft."
    ]
  }
};

function getRecipeFromUrl() {
  const q = window.location.search;
  if (q.indexOf("id=2") !== -1) return allDetailRecipes[2];
  if (q.indexOf("id=3") !== -1) return allDetailRecipes[3];
  if (q.indexOf("id=4") !== -1) return allDetailRecipes[4];
  if (q.indexOf("id=5") !== -1) return allDetailRecipes[5];
  if (q.indexOf("id=6") !== -1) return allDetailRecipes[6];
  if (q.indexOf("id=7") !== -1) return allDetailRecipes[7];
  if (q.indexOf("id=8") !== -1) return allDetailRecipes[8];
  return allDetailRecipes[1];
}

const detailRecipe = getRecipeFromUrl();

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderRecipeDetails() {
  setText("recipeTitle", detailRecipe.name);
  setText("recipeCategory", detailRecipe.category);
  setText("recipeCuisine", detailRecipe.cuisine);
  setText("recipeDescription", detailRecipe.description);
  setText("prepTimeText", detailRecipe.prepTime);
  setText("cookTimeText", detailRecipe.cookTime);

  const imgs = document.querySelectorAll(".gallery-section img");
  for (let i = 0; i < imgs.length; i++) {
    imgs[i].src = detailRecipe.gallery[i];
    imgs[i].alt = detailRecipe.name + " image " + (i + 1);
  }

  const stepsList = document.getElementById("stepsList");
  if (stepsList) {
    stepsList.innerHTML = "";
    for (let i = 0; i < detailRecipe.steps.length; i++) {
      const li = document.createElement("li");
      li.textContent = detailRecipe.steps[i];
      stepsList.appendChild(li);
    }
  }
}

function renderIngredientsAndCalories() {
  const servingsSelect = document.getElementById("servingsSelect");
  const list = document.getElementById("ingredientsList");
  if (!servingsSelect || !list) return;

  const servings = Number(servingsSelect.value);
  list.innerHTML = "";

  for (let i = 0; i < detailRecipe.ingredients.length; i++) {
    const ing = detailRecipe.ingredients[i];
    const li = document.createElement("li");
    const box = document.createElement("input");
    box.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = " " + (ing.amount * servings) + " " + ing.unit + " " + ing.name;

    box.addEventListener("change", function () {
      span.style.textDecoration = box.checked ? "line-through" : "none";
    });

    li.appendChild(box);
    li.appendChild(span);
    list.appendChild(li);
  }

  setText("totalCalories", detailRecipe.caloriesPerServing * servings);
  setText("perServingCalories", detailRecipe.caloriesPerServing);
  setText("proteinVal", detailRecipe.protein * servings);
  setText("carbsVal", detailRecipe.carbs * servings);
  setText("fatVal", detailRecipe.fat * servings);
  setText("fiberVal", detailRecipe.fiber * servings);
  setText("sugarVal", detailRecipe.sugar * servings);
}

function saveDetailFavorite() {
  let saved = localStorage.getItem("favoriteRecipes");
  let favList = saved !== null ? JSON.parse(saved) : [];

  if (favList.indexOf(detailRecipe.name) === -1) {
    favList.push(detailRecipe.name);
    localStorage.setItem("favoriteRecipes", JSON.stringify(favList));
    alert(detailRecipe.name + " added to favorites!");
  } else {
    alert(detailRecipe.name + " is already in favorites.");
  }
}

async function calculateNutritionFromApi() {
  const servings = Number(document.getElementById("servingsSelect").value);
  const resultBox = document.getElementById("apiNutritionResult");
  resultBox.textContent = "Checking API nutrition data...";

  try {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + detailRecipe.category.toLowerCase());
    const data = await res.json();
    const total = detailRecipe.caloriesPerServing * servings;
    resultBox.textContent = "API matched meal: " + data.meals[0].strMeal + " | Estimated for " + servings + " serving(s): " + total + " kcal.";
  } catch (err) {
    resultBox.textContent = "Could not reach nutrition API right now.";
  }
}

renderRecipeDetails();
renderIngredientsAndCalories();

if (document.getElementById("servingsSelect")) {
  document.getElementById("servingsSelect").addEventListener("change", renderIngredientsAndCalories);
}
if (document.getElementById("favDetailBtn")) {
  document.getElementById("favDetailBtn").addEventListener("click", saveDetailFavorite);
}
if (document.getElementById("calcNutritionBtn")) {
  document.getElementById("calcNutritionBtn").addEventListener("click", calculateNutritionFromApi);
}
