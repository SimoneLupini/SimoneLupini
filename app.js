// State Management
const state = {
    ingredients: [],
    cuisine: '',
    servings: 2,
    recipe: null,
    macros: null
};

// Target macro ratios
const TARGET_MACROS = {
    protein: 40,
    carbs: 30,
    fat: 30
};

const TOLERANCE = 5; // ±5% tolerance

// DOM Elements
const ingredientInput = document.getElementById('ingredient-input');
const addIngredientBtn = document.getElementById('add-ingredient-btn');
const ingredientsList = document.getElementById('ingredients-list');
const nextToPreferencesBtn = document.getElementById('next-to-preferences');
const backToIngredientsBtn = document.getElementById('back-to-ingredients');
const cuisineSelect = document.getElementById('cuisine-select');
const servingsInput = document.getElementById('servings-input');
const generateRecipeBtn = document.getElementById('generate-recipe-btn');
const startOverBtn = document.getElementById('start-over-btn');
const adjustRecipeBtn = document.getElementById('adjust-recipe-btn');

// Section navigation
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

// Ingredient Management
function addIngredient() {
    const ingredient = ingredientInput.value.trim();
    if (ingredient && !state.ingredients.includes(ingredient.toLowerCase())) {
        state.ingredients.push(ingredient.toLowerCase());
        renderIngredients();
        ingredientInput.value = '';
        updateNextButton();
    }
}

function removeIngredient(ingredient) {
    state.ingredients = state.ingredients.filter(i => i !== ingredient);
    renderIngredients();
    updateNextButton();
}

function renderIngredients() {
    ingredientsList.innerHTML = state.ingredients.map(ingredient => `
        <div class="ingredient-tag">
            ${ingredient}
            <button class="remove-btn" onclick="removeIngredient('${ingredient}')">×</button>
        </div>
    `).join('');
}

function updateNextButton() {
    nextToPreferencesBtn.disabled = state.ingredients.length === 0;
}

// Event Listeners for Ingredient Section
addIngredientBtn.addEventListener('click', addIngredient);
ingredientInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addIngredient();
    }
});

nextToPreferencesBtn.addEventListener('click', () => {
    showSection('preferences-section');
});

backToIngredientsBtn.addEventListener('click', () => {
    showSection('ingredient-section');
});

// Recipe Generation
generateRecipeBtn.addEventListener('click', async () => {
    state.cuisine = cuisineSelect.value;
    state.servings = parseInt(servingsInput.value);

    showSection('recipe-section');
    document.getElementById('loading').style.display = 'block';
    document.getElementById('recipe-content').style.display = 'none';

    await generateRecipe();
});

async function generateRecipe() {
    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generate recipe using AI-like logic
        const recipe = await createRecipe(state.ingredients, state.cuisine, state.servings);
        state.recipe = recipe;

        // Calculate macros
        const macros = calculateMacros(recipe);
        state.macros = macros;

        // Display recipe
        displayRecipe(recipe, macros);

        // Check macro balance and show suggestions
        checkMacroBalance(macros);

    } catch (error) {
        console.error('Error generating recipe:', error);
        alert('Failed to generate recipe. Please try again.');
        showSection('preferences-section');
    }
}

async function createRecipe(ingredients, cuisine, servings) {
    // This is a mock recipe generator
    // In production, this would call Claude API or another AI service

    const cuisinePrefix = cuisine ? `${cuisine.charAt(0).toUpperCase() + cuisine.slice(1)} ` : '';
    const mainIngredient = ingredients[0];

    // Generate recipe based on ingredients
    const recipe = {
        title: `${cuisinePrefix}${mainIngredient.charAt(0).toUpperCase() + mainIngredient.slice(1)} Delight`,
        cuisine: cuisine || 'Fusion',
        servings: servings,
        ingredients: generateIngredientList(ingredients, servings),
        instructions: generateInstructions(ingredients, cuisine)
    };

    return recipe;
}

function generateIngredientList(userIngredients, servings) {
    const baseMultiplier = servings / 2;
    const ingredients = [];

    // Add user ingredients with quantities
    userIngredients.forEach((ingredient, index) => {
        const amount = getIngredientAmount(ingredient, baseMultiplier);
        ingredients.push({
            name: ingredient,
            amount: amount.value,
            unit: amount.unit,
            // Nutritional estimates per serving
            protein: amount.protein / servings,
            carbs: amount.carbs / servings,
            fat: amount.fat / servings,
            calories: amount.calories / servings
        });
    });

    // Add complementary ingredients
    const complements = getComplementaryIngredients(userIngredients);
    complements.forEach(comp => {
        const amount = getIngredientAmount(comp.name, baseMultiplier);
        ingredients.push({
            name: comp.name,
            amount: amount.value,
            unit: amount.unit,
            protein: amount.protein / servings,
            carbs: amount.carbs / servings,
            fat: amount.fat / servings,
            calories: amount.calories / servings
        });
    });

    return ingredients;
}

function getIngredientAmount(ingredient, multiplier) {
    // Mock nutritional database - In production, use a real API
    const nutritionDB = {
        // Proteins
        'chicken': { value: 300 * multiplier, unit: 'g', protein: 62, carbs: 0, fat: 8, calories: 330 },
        'beef': { value: 300 * multiplier, unit: 'g', protein: 60, carbs: 0, fat: 20, calories: 500 },
        'fish': { value: 250 * multiplier, unit: 'g', protein: 50, carbs: 0, fat: 5, calories: 250 },
        'salmon': { value: 250 * multiplier, unit: 'g', protein: 50, carbs: 0, fat: 25, calories: 450 },
        'eggs': { value: 4 * multiplier, unit: 'eggs', protein: 24, carbs: 2, fat: 20, calories: 280 },
        'tofu': { value: 200 * multiplier, unit: 'g', protein: 20, carbs: 4, fat: 10, calories: 180 },
        'shrimp': { value: 250 * multiplier, unit: 'g', protein: 48, carbs: 2, fat: 3, calories: 240 },

        // Carbs
        'rice': { value: 150 * multiplier, unit: 'g', protein: 8, carbs: 120, fat: 1, calories: 520 },
        'pasta': { value: 150 * multiplier, unit: 'g', protein: 12, carbs: 120, fat: 2, calories: 550 },
        'potato': { value: 300 * multiplier, unit: 'g', protein: 6, carbs: 60, fat: 0, calories: 260 },
        'potatoes': { value: 300 * multiplier, unit: 'g', protein: 6, carbs: 60, fat: 0, calories: 260 },
        'bread': { value: 100 * multiplier, unit: 'g', protein: 8, carbs: 50, fat: 3, calories: 265 },
        'quinoa': { value: 150 * multiplier, unit: 'g', protein: 12, carbs: 90, fat: 6, calories: 480 },
        'oats': { value: 80 * multiplier, unit: 'g', protein: 10, carbs: 60, fat: 5, calories: 310 },
        'beans': { value: 200 * multiplier, unit: 'g', protein: 20, carbs: 50, fat: 2, calories: 300 },

        // Vegetables
        'tomatoes': { value: 200 * multiplier, unit: 'g', protein: 2, carbs: 8, fat: 0, calories: 40 },
        'tomato': { value: 200 * multiplier, unit: 'g', protein: 2, carbs: 8, fat: 0, calories: 40 },
        'onion': { value: 150 * multiplier, unit: 'g', protein: 2, carbs: 15, fat: 0, calories: 60 },
        'onions': { value: 150 * multiplier, unit: 'g', protein: 2, carbs: 15, fat: 0, calories: 60 },
        'garlic': { value: 15 * multiplier, unit: 'g', protein: 1, carbs: 5, fat: 0, calories: 20 },
        'spinach': { value: 100 * multiplier, unit: 'g', protein: 3, carbs: 4, fat: 0, calories: 25 },
        'broccoli': { value: 200 * multiplier, unit: 'g', protein: 6, carbs: 14, fat: 0, calories: 70 },
        'bell pepper': { value: 150 * multiplier, unit: 'g', protein: 2, carbs: 9, fat: 0, calories: 45 },
        'carrots': { value: 150 * multiplier, unit: 'g', protein: 1, carbs: 15, fat: 0, calories: 60 },
        'mushrooms': { value: 150 * multiplier, unit: 'g', protein: 5, carbs: 5, fat: 0, calories: 35 },

        // Fats
        'olive oil': { value: 30 * multiplier, unit: 'ml', protein: 0, carbs: 0, fat: 30, calories: 270 },
        'butter': { value: 30 * multiplier, unit: 'g', protein: 0, carbs: 0, fat: 30, calories: 270 },
        'cheese': { value: 80 * multiplier, unit: 'g', protein: 20, carbs: 2, fat: 25, calories: 320 },
        'avocado': { value: 150 * multiplier, unit: 'g', protein: 3, carbs: 15, fat: 22, calories: 280 },
        'nuts': { value: 40 * multiplier, unit: 'g', protein: 8, carbs: 8, fat: 20, calories: 240 },

        // Default
        'default': { value: 100 * multiplier, unit: 'g', protein: 3, carbs: 10, fat: 2, calories: 70 }
    };

    return nutritionDB[ingredient.toLowerCase()] || nutritionDB['default'];
}

function getComplementaryIngredients(userIngredients) {
    const complements = [];
    const hasProtein = userIngredients.some(i => ['chicken', 'beef', 'fish', 'salmon', 'eggs', 'tofu', 'shrimp'].includes(i));
    const hasCarbs = userIngredients.some(i => ['rice', 'pasta', 'potato', 'potatoes', 'bread', 'quinoa'].includes(i));
    const hasFat = userIngredients.some(i => ['olive oil', 'butter', 'cheese', 'avocado'].includes(i));

    if (!hasFat) complements.push({ name: 'olive oil' });
    if (!userIngredients.includes('onion') && !userIngredients.includes('onions')) complements.push({ name: 'onion' });
    if (!userIngredients.includes('garlic')) complements.push({ name: 'garlic' });

    return complements;
}

function generateInstructions(ingredients, cuisine) {
    return [
        'Prep all ingredients: wash, chop, and measure everything needed.',
        'Heat olive oil in a large pan over medium heat.',
        'Add aromatics (onion, garlic) and sauté until fragrant, about 2-3 minutes.',
        `Add main protein or vegetables and cook until ${ingredients.includes('chicken') || ingredients.includes('beef') ? 'browned' : 'tender'}.`,
        'Season with salt, pepper, and your choice of herbs and spices.',
        'Add any liquid ingredients or sauces and let simmer for 5-10 minutes.',
        'Adjust seasoning to taste.',
        'Serve hot and enjoy your delicious meal!'
    ];
}

function calculateMacros(recipe) {
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let totalCalories = 0;

    recipe.ingredients.forEach(ingredient => {
        totalProtein += ingredient.protein;
        totalCarbs += ingredient.carbs;
        totalFat += ingredient.fat;
        totalCalories += ingredient.calories;
    });

    // Calculate percentages (calories from each macro)
    const proteinCalories = totalProtein * 4;
    const carbsCalories = totalCarbs * 4;
    const fatCalories = totalFat * 9;
    const totalMacroCalories = proteinCalories + carbsCalories + fatCalories;

    return {
        protein: {
            grams: Math.round(totalProtein),
            percentage: Math.round((proteinCalories / totalMacroCalories) * 100)
        },
        carbs: {
            grams: Math.round(totalCarbs),
            percentage: Math.round((carbsCalories / totalMacroCalories) * 100)
        },
        fat: {
            grams: Math.round(totalFat),
            percentage: Math.round((fatCalories / totalMacroCalories) * 100)
        },
        calories: Math.round(totalCalories)
    };
}

function displayRecipe(recipe, macros) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('recipe-content').style.display = 'block';

    // Recipe header
    document.getElementById('recipe-title').textContent = recipe.title;
    document.getElementById('recipe-cuisine').textContent = `🍽️ ${recipe.cuisine}`;
    document.getElementById('recipe-servings').textContent = `👥 ${recipe.servings} servings`;

    // Macros
    displayMacros(macros);

    // Ingredients
    const ingredientsList = document.getElementById('recipe-ingredients');
    ingredientsList.innerHTML = recipe.ingredients.map(ing =>
        `<li>${ing.amount} ${ing.unit} ${ing.name}</li>`
    ).join('');

    // Instructions
    const instructionsList = document.getElementById('recipe-instructions');
    instructionsList.innerHTML = recipe.instructions.map(step =>
        `<li>${step}</li>`
    ).join('');
}

function displayMacros(macros) {
    // Protein
    document.getElementById('protein-value').textContent = `${macros.protein.grams}g`;
    document.getElementById('protein-bar').style.width = `${macros.protein.percentage}%`;
    document.getElementById('protein-percentage').textContent = `${macros.protein.percentage}%`;

    // Carbs
    document.getElementById('carbs-value').textContent = `${macros.carbs.grams}g`;
    document.getElementById('carbs-bar').style.width = `${macros.carbs.percentage}%`;
    document.getElementById('carbs-percentage').textContent = `${macros.carbs.percentage}%`;

    // Fat
    document.getElementById('fat-value').textContent = `${macros.fat.grams}g`;
    document.getElementById('fat-bar').style.width = `${macros.fat.percentage}%`;
    document.getElementById('fat-percentage').textContent = `${macros.fat.percentage}%`;

    // Total calories
    document.getElementById('total-calories').textContent = `${macros.calories} kcal`;
}

function checkMacroBalance(macros) {
    const suggestions = [];

    // Check protein
    if (Math.abs(macros.protein.percentage - TARGET_MACROS.protein) > TOLERANCE) {
        if (macros.protein.percentage < TARGET_MACROS.protein) {
            suggestions.push({
                macro: 'Protein',
                issue: `Too low (${macros.protein.percentage}% vs target ${TARGET_MACROS.protein}%)`,
                add: ['chicken breast', 'greek yogurt', 'eggs', 'lean beef', 'fish', 'tofu', 'protein powder'],
                remove: []
            });
        } else {
            suggestions.push({
                macro: 'Protein',
                issue: `Too high (${macros.protein.percentage}% vs target ${TARGET_MACROS.protein}%)`,
                add: [],
                remove: ['some protein source', 'reduce portion of meat/fish']
            });
        }
    }

    // Check carbs
    if (Math.abs(macros.carbs.percentage - TARGET_MACROS.carbs) > TOLERANCE) {
        if (macros.carbs.percentage < TARGET_MACROS.carbs) {
            suggestions.push({
                macro: 'Carbs',
                issue: `Too low (${macros.carbs.percentage}% vs target ${TARGET_MACROS.carbs}%)`,
                add: ['rice', 'quinoa', 'sweet potato', 'oats', 'whole grain bread', 'fruit'],
                remove: []
            });
        } else {
            suggestions.push({
                macro: 'Carbs',
                issue: `Too high (${macros.carbs.percentage}% vs target ${TARGET_MACROS.carbs}%)`,
                add: [],
                remove: ['rice/pasta', 'bread', 'potato', 'reduce portion of grains']
            });
        }
    }

    // Check fat
    if (Math.abs(macros.fat.percentage - TARGET_MACROS.fat) > TOLERANCE) {
        if (macros.fat.percentage < TARGET_MACROS.fat) {
            suggestions.push({
                macro: 'Fat',
                issue: `Too low (${macros.fat.percentage}% vs target ${TARGET_MACROS.fat}%)`,
                add: ['avocado', 'nuts', 'olive oil', 'salmon', 'cheese', 'nut butter'],
                remove: []
            });
        } else {
            suggestions.push({
                macro: 'Fat',
                issue: `Too high (${macros.fat.percentage}% vs target ${TARGET_MACROS.fat}%)`,
                add: [],
                remove: ['oil/butter', 'cheese', 'nuts', 'fatty cuts of meat']
            });
        }
    }

    if (suggestions.length > 0) {
        displaySuggestions(suggestions);
    } else {
        document.getElementById('macro-suggestions').style.display = 'none';
        adjustRecipeBtn.style.display = 'none';
    }
}

function displaySuggestions(suggestions) {
    const suggestionsSection = document.getElementById('macro-suggestions');
    const suggestionsContent = document.getElementById('suggestions-content');

    suggestionsContent.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item">
            <strong>${suggestion.macro}: ${suggestion.issue}</strong>
            ${suggestion.add.length > 0 ? `
                <p style="margin: 8px 0 5px 0; color: #155724; font-weight: 600;">✅ Consider adding:</p>
                <ul class="suggestion-list">
                    ${suggestion.add.map(item => `<li>${item}</li>`).join('')}
                </ul>
            ` : ''}
            ${suggestion.remove.length > 0 ? `
                <p style="margin: 8px 0 5px 0; color: #721c24; font-weight: 600;">❌ Consider removing:</p>
                <ul class="suggestion-list">
                    ${suggestion.remove.map(item => `<li>${item}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `).join('');

    suggestionsSection.style.display = 'block';
    adjustRecipeBtn.style.display = 'inline-block';
}

// Start Over
startOverBtn.addEventListener('click', () => {
    state.ingredients = [];
    state.cuisine = '';
    state.servings = 2;
    state.recipe = null;
    state.macros = null;

    ingredientInput.value = '';
    cuisineSelect.value = '';
    servingsInput.value = 2;
    renderIngredients();
    updateNextButton();

    showSection('ingredient-section');
});

// Adjust Recipe (returns to ingredient section with current ingredients)
adjustRecipeBtn.addEventListener('click', () => {
    showSection('ingredient-section');
});

// Initialize
updateNextButton();
