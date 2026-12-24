var meals = [
  {
    name: "Salmon Power Bowl",
    description: "Spiced salmon cubes over a colorful bowl of fresh vegetables",
    image: "images/1.avif",
    level: "Easy",
    cuisine: "Healthy",
    rating: 4.7,
    reviews: 312,
    prepTime: 20,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "300g salmon fillet, cubed",
      "2 eggs",
      "1 cup corn",
      "1 cup edamame beans",
      "1 cup red cabbage, shredded",
      "1 cucumber, diced",
      "8 cherry tomatoes, halved",
      "2 tbsp olive oil",
      "1 tsp paprika",
    ],
    instructions: [
      "Boil the eggs for 9 minutes, then cool, peel and cut them in half.",
      "Mix the salmon with olive oil, paprika, salt and pepper.",
      "Cook the salmon in a hot pan for 6 to 8 minutes, until it flakes easily.",
      "Boil the edamame for 4 minutes and drain.",
      "Arrange the vegetables, corn and edamame in two bowls.",
      "Top with the salmon and eggs, then serve.",
    ],
    nutrition: { calories: 520, protein: 41, carbs: 32, fat: 26, fiber: 9, sodium: 480 },
    tips: [
      "Dry the salmon well so it turns golden",
      "Prepare the vegetables the night before",
      "Squeeze fresh lemon on top just before serving",
    ],
  },
  {
    name: "Chicken Caesar Salad",
    description: "Crisp lettuce, grilled chicken and creamy Caesar dressing",
    image: "images/2.avif",
    level: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 268,
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    ingredients: [
      "2 chicken breasts",
      "1 large romaine lettuce",
      "10 cherry tomatoes",
      "2 slices bread, cubed",
      "50g parmesan cheese",
      "5 tbsp Caesar dressing",
      "2 tbsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Season the chicken with salt, pepper and half of the olive oil.",
      "Grill it for 6 to 7 minutes on each side, until no pink remains inside.",
      "Toast the bread cubes in the remaining oil until golden.",
      "Wash, dry and chop the lettuce, then halve the tomatoes.",
      "Toss the lettuce with the dressing.",
      "Add sliced chicken, tomatoes, bread and parmesan.",
    ],
    nutrition: { calories: 430, protein: 38, carbs: 18, fat: 23, fiber: 4, sodium: 760 },
    tips: [
      "Let the chicken rest 5 minutes before slicing",
      "Add the dressing at the last moment to keep the lettuce crisp",
      "Shave the parmesan with a vegetable peeler",
    ],
  },
  {
    name: "Shrimp Pad Thai",
    description: "Stir-fried rice noodles with shrimp in a sweet and sour sauce",
    image: "images/3.avif",
    level: "Intermediate",
    cuisine: "Thai",
    rating: 4.8,
    reviews: 421,
    prepTime: 25,
    cookTime: 15,
    servings: 3,
    ingredients: [
      "250g flat rice noodles",
      "300g shrimp, peeled",
      "2 eggs",
      "2 cups bean sprouts",
      "3 green onions, sliced",
      "3 tbsp tamarind paste",
      "3 tbsp fish sauce",
      "2 tbsp brown sugar",
      "3 tbsp crushed peanuts",
    ],
    instructions: [
      "Soak the noodles in warm water for 20 minutes, then drain.",
      "Mix the tamarind paste, fish sauce and sugar in a small bowl.",
      "Cook the shrimp in a hot oiled pan for 3 minutes, then set aside.",
      "Scramble the eggs in the same pan.",
      "Add the noodles and sauce, and stir for 3 to 4 minutes.",
      "Return the shrimp, add the sprouts and onions, and top with peanuts.",
    ],
    nutrition: { calories: 560, protein: 31, carbs: 78, fat: 14, fiber: 4, sodium: 1450 },
    tips: [
      "Do not over-soak the noodles or they will break",
      "Keep the heat high and keep stirring",
      "Serve with lime wedges",
    ],
  },
  {
    name: "Vegetable Samosas",
    description: "Crispy golden pastry filled with spiced potatoes and peas",
    image: "images/4.avif",
    level: "Advanced",
    cuisine: "Indian",
    rating: 4.9,
    reviews: 356,
    prepTime: 50,
    cookTime: 25,
    servings: 6,
    ingredients: [
      "2 cups flour",
      "4 tbsp oil for the dough",
      "4 potatoes, boiled",
      "1 cup green peas",
      "1 onion, diced",
      "1 tsp cumin seeds",
      "1 tsp garam masala",
      "1 green chili, chopped",
      "Oil for frying",
    ],
    instructions: [
      "Mix the flour, oil and a pinch of salt, then knead with a little water into a firm dough.",
      "Cover the dough and let it rest for 30 minutes.",
      "Fry the cumin, onion and chili, then add the peas, mashed potatoes and garam masala.",
      "Roll the dough into circles, cut in half and shape each half into a cone.",
      "Fill the cones and seal the edges with water.",
      "Fry in batches on medium heat until golden, then drain on paper.",
    ],
    nutrition: { calories: 340, protein: 7, carbs: 46, fat: 14, fiber: 5, sodium: 390 },
    tips: [
      "Let the filling cool before shaping",
      "Medium heat gives a crispier crust than high heat",
      "Freeze them unfried for a quick snack later",
      "Serve with mint chutney",
    ],
  },
  {
    name: "Chicken Fried Rice",
    description: "Quick fluffy rice with chicken, egg and vegetables",
    image: "images/5.avif",
    level: "Easy",
    cuisine: "Chinese",
    rating: 4.5,
    reviews: 289,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "4 cups cooked rice, cold",
      "250g chicken breast, diced",
      "2 eggs",
      "1 cup peas",
      "1 carrot, diced",
      "3 green onions, sliced",
      "2 garlic cloves, minced",
      "3 tbsp soy sauce",
      "1 tbsp sesame oil",
    ],
    instructions: [
      "Cook the chicken in an oiled pan until no pink remains, then set aside.",
      "Scramble the eggs in the same pan and set aside.",
      "Fry the garlic, carrot and peas for 3 minutes.",
      "Add the cold rice and break up any lumps.",
      "Stir in the soy sauce and sesame oil until the rice is steaming hot.",
      "Return the chicken and eggs, then add the green onions.",
    ],
    nutrition: { calories: 450, protein: 26, carbs: 58, fat: 12, fiber: 3, sodium: 890 },
    tips: [
      "Cold rice from the fridge fries better than fresh rice",
      "Put cooked rice in the fridge within an hour",
      "Use a wide pan so the rice does not steam",
    ],
  },
  {
    name: "Spaghetti Carbonara",
    description: "Creamy egg and parmesan pasta with crispy beef bacon",
    image: "images/6.avif",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 503,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti",
      "150g beef bacon, diced",
      "3 eggs",
      "1 egg yolk",
      "100g parmesan cheese, grated",
      "1 tsp black pepper",
      "Salt for the pasta water",
    ],
    instructions: [
      "Boil the spaghetti in salted water and keep one cup of the water.",
      "Cook the beef bacon in a pan until crispy.",
      "Whisk the eggs, yolk, parmesan and black pepper.",
      "Add the drained hot pasta to the bacon and take the pan off the heat.",
      "Pour in the egg mixture and stir quickly.",
      "Add a little pasta water until the sauce is creamy, then serve.",
    ],
    nutrition: { calories: 610, protein: 30, carbs: 72, fat: 22, fiber: 3, sodium: 820 },
    tips: [
      "Take the pan off the heat so the eggs do not scramble",
      "Pasteurized eggs are safer because the sauce is barely cooked",
      "Serve immediately while it is creamy",
    ],
  },
  {
    name: "Garlic Butter Shrimp",
    description: "Pan-seared jumbo shrimp in a sizzling garlic butter sauce",
    image: "images/7.avif",
    level: "Easy",
    cuisine: "Mediterranean",
    rating: 4.7,
    reviews: 377,
    prepTime: 10,
    cookTime: 10,
    servings: 2,
    ingredients: [
      "500g jumbo shrimp",
      "3 tbsp butter",
      "1 tbsp olive oil",
      "5 garlic cloves, minced",
      "1 lemon",
      "1 tsp dried oregano",
      "Fresh parsley, chopped",
      "Salt and black pepper",
    ],
    instructions: [
      "Clean the shrimp and dry them with paper towels.",
      "Season with salt, pepper and oregano.",
      "Heat the olive oil and cook the shrimp for 2 to 3 minutes on each side, until pink.",
      "Lower the heat, then add the butter and garlic for 1 minute.",
      "Add the lemon juice and spoon the sauce over the shrimp.",
      "Sprinkle with parsley and serve with bread.",
    ],
    nutrition: { calories: 390, protein: 43, carbs: 6, fat: 22, fiber: 1, sodium: 690 },
    tips: [
      "Do not crowd the pan",
      "Overcooked shrimp turn rubbery, so watch the time",
      "Add the garlic late so it does not burn",
    ],
  },
];

var currentIndex = -1;

showRandomMeal();

function showRandomMeal() {
  var randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex === currentIndex);

  currentIndex = randomIndex;
  displayMeal(meals[currentIndex]);
}

function displayMeal(meal) {
  document.getElementById("mealImage").src = meal.image;
  document.getElementById("mealImage").alt = meal.name;
  document.getElementById("mealName").innerHTML = meal.name;
  document.getElementById("mealDescription").innerHTML = meal.description;
  document.getElementById("mealLevel").innerHTML = meal.level;
  document.getElementById("mealCuisine").innerHTML = meal.cuisine;
  document.getElementById("mealRating").innerHTML = meal.rating;
  document.getElementById("mealReviews").innerHTML = "(" + meal.reviews + " reviews)";
  document.getElementById("prepTime").innerHTML = meal.prepTime + " min";
  document.getElementById("cookTime").innerHTML = meal.cookTime + " min";
  document.getElementById("servings").innerHTML = meal.servings + " people";

  displayWarning(meal.prepTime + meal.cookTime);
  displayIngredients(meal.ingredients);
  displayInstructions(meal.instructions);
  displayNutrition(meal.nutrition);
  displayTips(meal.tips);
}

function displayWarning(totalTime) {
  var warning = "";

  if (totalTime > 45) {
    warning = `
      <div class="warning">
        <i class="fas fa-triangle-exclamation"></i>
        <div>
          <strong>Extended Preparation Time</strong>
          <span>This recipe requires more than 45 minutes to prepare. Plan accordingly!</span>
        </div>
      </div>`;
  }

  document.getElementById("timeWarning").innerHTML = warning;
}

function displayIngredients(ingredients) {
  var items = "";

  for (var i = 0; i < ingredients.length; i++) {
    items += `<div class="ingredient"><span>${i + 1}</span>${ingredients[i]}</div>`;
  }

  document.getElementById("ingredientsTab").innerHTML = `<div class="ingredients">${items}</div>`;
}

function displayInstructions(instructions) {
  var steps = "";

  for (var i = 0; i < instructions.length; i++) {
    steps += `<div class="step"><span>${i + 1}</span><p>${instructions[i]}</p></div>`;
  }

  document.getElementById("instructionsTab").innerHTML = steps;
}

function displayNutrition(nutrition) {
  document.getElementById("nutritionTab").innerHTML = `
    <div class="row g-3">
      ${nutritionBox("fa-fire", "Calories", nutrition.calories + " kcal")}
      ${nutritionBox("fa-dumbbell", "Protein", nutrition.protein + "g")}
      ${nutritionBox("fa-wheat-awn", "Carbohydrates", nutrition.carbs + "g")}
      ${nutritionBox("fa-droplet", "Fat", nutrition.fat + "g")}
      ${nutritionBox("fa-seedling", "Fiber", nutrition.fiber + "g")}
      ${nutritionBox("fa-cube", "Sodium", nutrition.sodium + "mg")}
    </div>`;
}

function nutritionBox(icon, label, value) {
  return `
    <div class="col-sm-6">
      <div class="nutrition"><i class="fas ${icon}"></i>${label}<strong>${value}</strong></div>
    </div>`;
}

function displayTips(tips) {
  var items = "";

  for (var i = 0; i < tips.length; i++) {
    items += `<div class="tip"><i class="fas fa-circle-check"></i>${tips[i]}</div>`;
  }

  document.getElementById("tipsTab").innerHTML = items;
}
