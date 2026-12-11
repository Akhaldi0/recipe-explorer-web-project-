
const detailRecipe = {
  name: "Grilled Chicken & Rice Bowl",
  caloriesPerServing: 520,
  protein: 45,
  carbs: 48,
  fat: 14,
  fiber: 6,
  sugar: 3,
  ingredients: [
    { name: "Chicken breast", amount: 180, unit: "g" },
    { name: "Cooked brown rice", amount: 150, unit: "g" },
    { name: "Steamed broccoli", amount: 100, unit: "g" },
    { name: "Olive oil", amount: 10, unit: "ml" }
  ]
};

function renderIngredientsAndCalories() {
  const servingsSelect = document.getElementById("servingsSelect");
  const list = document.getElementById("ingredientsList");
  const totalCalSpan = document.getElementById("totalCalories");
  const perServingSpan = document.getElementById("perServingCalories");

  if (!servingsSelect || !list || !totalCalSpan || !perServingSpan) {
    return;
  }

  const servings = Number(servingsSelect.value);
  list.innerHTML = "";

  for (let i = 0; i < detailRecipe.ingredients.length; i++) {
    const ing = detailRecipe.ingredients[i];
    const scaledAmount = ing.amount * servings;

    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const textSpan = document.createElement("span");
    textSpan.textContent = " " + scaledAmount + " " + ing.unit + " " + ing.name;

    checkbox.addEventListener("change", function () {
      if (checkbox.checked) {
        textSpan.style.textDecoration = "line-through";
      } else {
        textSpan.style.textDecoration = "none";
      }
    });

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    list.appendChild(li);
  }

  totalCalSpan.textContent = detailRecipe.caloriesPerServing * servings;
  perServingSpan.textContent = detailRecipe.caloriesPerServing;

  if (document.getElementById("proteinVal")) {
    document.getElementById("proteinVal").textContent = detailRecipe.protein * servings;
    document.getElementById("carbsVal").textContent = detailRecipe.carbs * servings;
    document.getElementById("fatVal").textContent = detailRecipe.fat * servings;
    document.getElementById("fiberVal").textContent = detailRecipe.fiber * servings;
    document.getElementById("sugarVal").textContent = detailRecipe.sugar * servings;
  }
}

function saveDetailFavorite() {
  let saved = localStorage.getItem("favoriteRecipes");
  let favList = [];

  if (saved !== null) {
    favList = JSON.parse(saved);
  }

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
    const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken");
    const data = await response.json();
    const firstMeal = data.meals[0];
    const estimatedTotal = detailRecipe.caloriesPerServing * servings;

    resultBox.textContent =
      "API matched meal: " + firstMeal.strMeal +
      " | Estimated for " + servings + " serving(s): " + estimatedTotal + " kcal.";
  } catch (error) {
    resultBox.textContent = "Could not reach nutrition API right now.";
  }
}

renderIngredientsAndCalories();

const servingsSelectEl = document.getElementById("servingsSelect");
if (servingsSelectEl) {
  servingsSelectEl.addEventListener("change", renderIngredientsAndCalories);
}

const favDetailBtnEl = document.getElementById("favDetailBtn");
if (favDetailBtnEl) {
  favDetailBtnEl.addEventListener("click", saveDetailFavorite);
}

const calcNutritionBtnEl = document.getElementById("calcNutritionBtn");
if (calcNutritionBtnEl) {
  calcNutritionBtnEl.addEventListener("click", calculateNutritionFromApi);
}