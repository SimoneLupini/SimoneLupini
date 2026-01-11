# Recipe Generator - Food Mood Style 🍳

A beautiful, interactive recipe generator that creates personalized recipes based on your available ingredients, with built-in macro tracking and intelligent suggestions.

## Features

- **Ingredient-Based Recipe Generation**: Enter the ingredients you have, and get a custom recipe
- **Cuisine Selection**: Choose from various cuisine influences (Italian, Mexican, Asian, Mediterranean, etc.)
- **Flexible Servings**: Adjust the recipe for 1-12 servings
- **Macro Tracking**: Automatic calculation of protein, carbs, and fat percentages
- **Smart Suggestions**: Get recommendations to adjust your recipe if macros are off-target
- **Beautiful UI**: Clean, modern design inspired by Food Mood aesthetics

## Target Macro Ratios

The app targets the following macro distribution:
- **Protein**: 40%
- **Carbs**: 30%
- **Fat**: 30%

If your recipe falls outside these ratios (±5% tolerance), the app will suggest ingredients to add or remove.

## How to Use

1. **Add Ingredients**: Enter ingredients you have available, one at a time
2. **Set Preferences**: Choose your preferred cuisine style and number of servings
3. **Generate Recipe**: Click to create your personalized recipe
4. **Review Macros**: Check the nutritional breakdown per serving
5. **Adjust if Needed**: Follow suggestions to balance your macros

## Technology

- Pure HTML5, CSS3, and JavaScript (no frameworks required)
- Responsive design for mobile and desktop
- Mock nutritional database (ready for API integration)

## Getting Started

Simply open `index.html` in your web browser. No build process or server required!

```bash
# Clone the repository
git clone https://github.com/YourUsername/SimoneLupini.git

# Open in browser
open index.html
```

## Future Enhancements

- Integration with Claude API for AI-powered recipe generation
- Real nutritional database (e.g., USDA FoodData Central)
- Save favorite recipes
- Print/export recipes
- Dietary restriction filters
- Recipe image generation

## Nutritional Database

The current version includes a mock database with common ingredients. For production use, consider integrating:
- [USDA FoodData Central API](https://fdc.nal.usda.gov/api-guide.html)
- [Nutritionix API](https://www.nutritionix.com/business/api)
- [Edamam Nutrition API](https://www.edamam.com/)

## License

MIT License - Feel free to use and modify as needed!

---

Made with 💚 for food lovers
