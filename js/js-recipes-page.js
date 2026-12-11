// js/recipes-page.js
const recipesData = [
  {
    id: 1,
    name: "Grilled Chicken & Rice Bowl",
    category: "Chicken",
    diet: "High-Protein",
    prepTime: 20,
    calories: 520,
    image: "Assets/chick_rice_bowl.jpg",
    description: "Lean chicken breast with brown rice and steamed broccoli."
  },
  {
    id: 2,
    name: "Chickpea & Cucumber Salad",
    category: "Vegetarian",
    diet: "Vegan",
    prepTime: 10,
    calories: 390,
    image: "Assets/chickpeasalad.jpg",
    description: "Fresh salad with chickpeas, cucumber, and light lemon dressing."
  },
  {
    id: 3,
    name: "Baked Salmon & Sweet Potato",
    category: "Seafood",
    diet: "High-Protein",
    prepTime: 25,
    calories: 560,
    image: "Assets/salmon.jpg",
    description: "Oven-baked salmon fillet with roasted sweet potato wedges."
  },
  {
    id: 4,
    name: "Greek Yogurt Berry Parfait",
    category: "Dessert",
    diet: "Vegetarian",
    prepTime: 5,
    calories: 280,
    image: "Assets/dessert.jpg",
    description: "Creamy yogurt layered with fresh berries and rolled oats."
  },
  {
    id: 5,
    name: "Garlic Chicken Stir-Fry",
    category: "Chicken",
    diet: "High-Protein",
    prepTime: 18,
    calories: 470,
    image: "Assets/Chick.jpg",
    description: "Quick skillet chicken with bell peppers and garlic sauce."
  },
  {
    id: 6,
    name: "Lentil & Tomato Soup",
    category: "Vegetarian",
    diet: "Vegan",
    prepTime: 30,
    calories: 340,
    image: "Assets/soup.jpg",
    description: "Warm lentil soup simmered with tomatoes, onions, and herbs."
  },
  {
    id: 7,
    name: "Tuna & White Bean Bowl",
    category: "Seafood",
    diet: "High-Protein",
    prepTime: 12,
    calories: 410,
    image: "Assets/Tuna.jpg",
    description: "Fast protein bowl with tuna, white beans, greens, and olive oil."
  },
  {
    id: 8,
    name: "Baked Cinnamon Apples",
    category: "Dessert",
    diet: "Vegan",
    prepTime: 22,
    calories: 240,
    image: "Assets/apples.jpg",
    description: "Soft baked apple slices dusted with cinnamon and oats."
  }
];

function addToFavorites(recipeName) {
  let saved = localStorage.getItem("favoriteRecipes");
  let favArray = [];

  if (saved !== null) {
    favArray = JSON.parse(saved);
  }

  if (favArray.indexOf(recipeName) === -1) {
    favArray.push(recipeName);
    localStorage.setItem("favoriteRecipes", JSON.stringify(favArray));
    alert(recipeName + " added to favorites!");
  } else {
    alert(recipeName + " is already in your favorites.");
  }
}

function displayRecipes() {
  const searchText = document.getElementById("searchBox").value.toLowerCase();
  const categoryVal = document.getElementById("categoryBox").value;
  const dietVal = document.getElementById("dietBox").value;
  const maxTimeText = document.getElementById("maxTimeBox").value;
  const maxCalText = document.getElementById("maxCalBox").value;
  const sortVal = document.getElementById("sortBox").value;
  const listDiv = document.getElementById("recipesList");

  const filteredList = [];

  for (let i = 0; i < recipesData.length; i++) {
    const r = recipesData[i];

    const matchName = r.name.toLowerCase().indexOf(searchText) !== -1;
    const matchCategory = (categoryVal === "All") || (r.category === categoryVal);

    let matchDiet = false;
    if (dietVal === "All") {
      matchDiet = true;
    } else if (dietVal === "Vegetarian") {
      if (r.diet === "Vegetarian" || r.diet === "Vegan") {
        matchDiet = true;
      }
    } else {
      if (r.diet === dietVal) {
        matchDiet = true;
      }
    }

    let matchTime = true;
    if (maxTimeText !== "") {
      if (r.prepTime > Number(maxTimeText)) {
        matchTime = false;
      }
    }

    let matchCal = true;
    if (maxCalText !== "") {
      if (r.calories > Number(maxCalText)) {
        matchCal = false;
      }
    }

    if (matchName && matchCategory && matchDiet && matchTime && matchCal) {
      filteredList.push(r);
    }
  }

  // Simple sorting with nested loops and if comparisons
  for (let i = 0; i < filteredList.length; i++) {
    for (let j = i + 1; j < filteredList.length; j++) {
      let shouldSwap = false;

      if (sortVal === "az") {
        if (filteredList[i].name.toLowerCase() > filteredList[j].name.toLowerCase()) {
          shouldSwap = true;
        }
      } else if (sortVal === "za") {
        if (filteredList[i].name.toLowerCase() < filteredList[j].name.toLowerCase()) {
          shouldSwap = true;
        }
      } else if (sortVal === "calories") {
        if (filteredList[i].calories > filteredList[j].calories) {
          shouldSwap = true;
        }
      } else if (sortVal === "time") {
        if (filteredList[i].prepTime > filteredList[j].prepTime) {
          shouldSwap = true;
        }
      }

      if (shouldSwap) {
        const temp = filteredList[i];
        filteredList[i] = filteredList[j];
        filteredList[j] = temp;
      }
    }
  }

  listDiv.innerHTML = "";

  if (filteredList.length === 0) {
    listDiv.innerHTML = "<p>No recipes match your filters.</p>";
    return;
  }

  for (let i = 0; i < filteredList.length; i++) {
    const r = filteredList[i];
    listDiv.innerHTML +=
      "<article class='card'>" +
        "<img src='" + r.image + "' alt='" + r.name + "'>" +
        "<h3>" + r.name + "</h3>" +
        "<p><strong>Category:</strong> " + r.category + " | <strong>Diet:</strong> " + r.diet + "</p>" +
        "<p><strong>Prep Time:</strong> " + r.prepTime + " min | <strong>Calories:</strong> " + r.calories + " kcal/serving</p>" +
        "<p>" + r.description + "</p>" +
        "<a href='recipe-details.html?id=" + r.id + "' class='btn'>Recipe Details</a> " +
        "<button type='button' class='btn btn-secondary' onclick=\"addToFavorites('" + r.name + "')\">Add to Favorites</button>" +
      "</article>";
  }
}

displayRecipes();

document.getElementById("searchBox").addEventListener("input", displayRecipes);
document.getElementById("categoryBox").addEventListener("change", displayRecipes);
document.getElementById("dietBox").addEventListener("change", displayRecipes);
document.getElementById("maxTimeBox").addEventListener("input", displayRecipes);
document.getElementById("maxCalBox").addEventListener("input", displayRecipes);
document.getElementById("sortBox").addEventListener("change", displayRecipes);