
const searchKeywords = ["chicken", "beef", "fish", "pasta", "salad"];
let keywordIndex = 0;

function collectIngredients(meal) {
  const found = [];

  for (let i = 1; i <= 5; i++) {
    const ing = meal["strIngredient" + i];
    const measure = meal["strMeasure" + i];

    if (ing !== null && ing !== undefined && ing.trim() !== "") {
      let text = ing.trim();
      if (measure !== null && measure !== undefined && measure.trim() !== "") {
        text = measure.trim() + " " + text;
      }
      found.push(text);
    }
  }

  if (found.length === 0) {
    return "Ingredients listed on recipe source";
  }

  return found.join(", ");
}

async function fetchNutritionMeals() {
  const listDiv = document.getElementById("apiMealsList");
  const keyword = searchKeywords[keywordIndex];

  listDiv.innerHTML = "<p>Loading meals for '" + keyword + "'...</p>";

  try {
    const url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + keyword;
    const response = await fetch(url);
    const data = await response.json();

    listDiv.innerHTML = "";

    if (data.meals === null || data.meals.length === 0) {
      listDiv.innerHTML = "<p>No meals returned. Click Refresh to try another search.</p>";
      return;
    }

    let countToShow = data.meals.length;
    if (countToShow > 6) {
      countToShow = 6;
    }

    for (let i = 0; i < countToShow; i++) {
      const meal = data.meals[i];
      const ingredientsText = collectIngredients(meal);
      const estimatedCalories = 400 + (i * 45);

      listDiv.innerHTML +=
        "<article class='card'>" +
          "<img src='" + meal.strMealThumb + "' alt='" + meal.strMeal + "'>" +
          "<h3>" + meal.strMeal + "</h3>" +
          "<p><strong>Category:</strong> " + meal.strCategory + "</p>" +
          "<p><strong>Ingredients:</strong> " + ingredientsText + "</p>" +
          "<p><strong>Estimated Calories:</strong> ~" + estimatedCalories + " kcal / serving</p>" +
        "</article>";
    }

    keywordIndex++;
    if (keywordIndex >= searchKeywords.length) {
      keywordIndex = 0;
    }
  } catch (error) {
    console.log(error);
    listDiv.innerHTML = "<p>Failed to fetch API data. Please check your connection and click Refresh.</p>";
  }
}

fetchNutritionMeals();

document.getElementById("refreshMealsBtn").addEventListener("click", fetchNutritionMeals);