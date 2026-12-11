
const mealSuggestions = [
  {
    name: "Grilled Chicken & Rice Bowl",
    info: "520 kcal | Ready in 20 mins",
    link: "recipe-details.html?id=1"
  },
  {
    name: "Chickpea & Cucumber Salad",
    info: "390 kcal | Ready in 10 mins",
    link: "recipe-details.html?id=2"
  },
  {
    name: "Baked Salmon & Sweet Potato",
    info: "560 kcal | Ready in 25 mins",
    link: "recipe-details.html?id=3"
  },
  {
    name: "Greek Yogurt Berry Parfait",
    info: "280 kcal | Ready in 5 mins",
    link: "recipe-details.html?id=4"
  }
];
let currentIndex = 0;

const whatToEatBtn = document.getElementById("whatToEatBtn");
const randomMealBox = document.getElementById("randomMealBox");

if (whatToEatBtn && randomMealBox) {
  whatToEatBtn.addEventListener("click", function () {
    const pick = mealSuggestions[currentIndex];

    randomMealBox.style.display = "block";
    randomMealBox.innerHTML =
      "<h3>Suggested Meal: " + pick.name + "</h3>" +
      "<p>" + pick.info + "</p>" +
      "<a href='" + pick.link + "' class='btn'>Open Recipe</a>";

    currentIndex++;
    if (currentIndex >= mealSuggestions.length) {
      currentIndex = 0;
    }
  });
}