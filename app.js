// Recipe Data Array
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 20,
        difficulty: "easy",
        description: "A quick and creamy pasta dish made with eggs, cheese, pancetta, and pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Thai Green Curry",
        time: 45,
        difficulty: "medium",
        description: "Aromatic and spicy coconut curry with fresh green chilies and basil.",
        category: "curry"
    },
    {
        id: 3,
        title: "Beef Wellington",
        time: 90,
        difficulty: "hard",
        description: "A tender steak coated in pâté and duxelles, wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetable salad with feta cheese, olives, and olive oil dressing.",
        category: "salad"
    },
    {
        id: 5,
        title: "Homemade Sourdough Bread",
        time: 180,
        difficulty: "hard",
        description: "Artisan bread with a crispy crust and soft, airy crumb.",
        category: "baking"
    },
    {
        id: 6,
        title: "Chicken Tikka Masala",
        time: 60,
        difficulty: "medium",
        description: "Roasted marinated chicken chunks in a spiced curry sauce.",
        category: "curry"
    },
    {
        id: 7,
        title: "Mushroom Risotto",
        time: 40,
        difficulty: "medium",
        description: "Creamy Italian rice dish cooked with broth and mixed forest mushrooms.",
        category: "rice"
    },
    {
        id: 8,
        title: "Chocolate Soufflé",
        time: 35,
        difficulty: "hard",
        description: "Light, airy, and decadent chocolate dessert served immediately.",
        category: "dessert"
    }
];

// DOM Selection
const recipeContainer = document.querySelector('#recipe-container');

// Create Recipe Card Function
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// Render Recipes Function
const renderRecipes = (recipesToRender) => {
    // Map recipes to HTML strings and join them
    const htmlString = recipesToRender
        .map(recipe => createRecipeCard(recipe))
        .join('');
    
    // Set innerHTML of the container
    recipeContainer.innerHTML = htmlString;
};

// Initialize the App
renderRecipes(recipes);
