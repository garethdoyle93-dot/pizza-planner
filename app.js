const form = document.querySelector('#planner-form');
const recipeSelect = document.querySelector('#recipe');
const quantityInput = document.querySelector('#quantity');
const status = document.querySelector('#status');
const results = document.querySelector('#results');
const ingredients = document.querySelector('#ingredients');
const batchSummary = document.querySelector('#batch-summary');
const recipeInfo = document.querySelector('#recipe-info');
const recipeName = document.querySelector('#recipe-name');
const recipeDescription = document.querySelector('#recipe-description');
const recipeCategory = document.querySelector('#recipe-category');
const recipeStyle = document.querySelector('#recipe-style');
const recipeHydration = document.querySelector('#recipe-hydration');
const recipeBestFor = document.querySelector('#recipe-best-for');
const recipePrepTime = document.querySelector('#recipe-prep-time');
const recipeBakeTime = document.querySelector('#recipe-bake-time');
const recipeFermentationTop = document.querySelector('#recipe-fermentation-top');
const recipeTags = document.querySelector('#recipe-tags');
const recipeSource = document.querySelector('#recipe-source');
const recipeSourceLink = document.querySelector('#recipe-source-link');
const recipeInstructions = document.querySelector('#recipe-instructions-list');
const builderCategory = document.querySelector('#builder-category');
const builderStyle = document.querySelector('#builder-style');
const builderYield = document.querySelector('#builder-yield');
const yieldField = document.querySelector('#yield-field');
const pizzaBallWeights = document.querySelector('#pizza-ball-weights');
const libraryCategory =  document.querySelector('#library-category');
const libraryStyle = document.querySelector('#library-style');
const librarySearch = document.querySelector('#library-search');
const recipeList = document.querySelector('#recipe-list');
const ingredientSection = document.querySelector('#ingredient-section');
const addIngredientButton = document.querySelector('#add-ingredient');
const formulaHydration = document.querySelector('#formula-hydration');
const formulaSalt = document.querySelector('#formula-salt');
const formulaSugar = document.querySelector('#formula-sugar');
const formulaOil = document.querySelector('#formula-oil');
const formulaYeast = document.querySelector('#formula-yeast');

let recipes = [];

const yeastFactors = {
  instant: 1,
  'active-dry': 1.25,
  fresh: 3,
};
const libraryStyles = {

  pizza: [
    'New York',
    'Neapolitan',
    'Detroit',
    'Chicago',
    'Roman',
    'Sicilian',
    'Gluten Free',
    'Pan Pizza',
    'Other'
  ],

  bread: [
    'Sandwich Roll',
    'French Bread',
    'Ciabatta Bread',
    'Pita Bread',
    'Hamburger Buns',
    'Other'
  ]
};

function updateCategoryFields() {
  
    const category =
      builderCategory.value;
  
    if (category === 'bread') {
  
      yieldField.hidden = false;
      pizzaBallWeights.hidden = true;
  
    } else {
  
      yieldField.hidden = true;
      pizzaBallWeights.hidden = false;
  
    }
  
  }

function formatGrams(value, precision = 0) {
  return `${Number(value.toFixed(precision))} g`;
}
function updateBuilderStyles() {

    const category =
      builderCategory.value;
  
    const styles =
      libraryStyles[category] || [];
  
    const currentValue =
      builderStyle.value;
  
    builderStyle.innerHTML = '';
  
    styles.forEach(style => {
  
      const option =
        document.createElement('option');
  
      option.value = style;
      option.textContent = style;
  
      builderStyle.appendChild(option);
  
    });
  
    if (
      styles.includes(currentValue)
    ) {
  
      builderStyle.value =
        currentValue;
  
    }
  
  }

function updateLibraryStyles() {

      const category =
        libraryCategory.value;
    
      libraryStyle.innerHTML =
       '<option value="all">All Styles</option>';
    
      if (
        category === 'all'
      ) {
        return;
      }
    
      const styles =
        libraryStyles[category] || [];
    
      styles.forEach(style => {
    
        const option =
          document.createElement('option');
    
        option.value = style;
        option.textContent = style;
    
        libraryStyle.appendChild(option);
    
      });
    
    }
function renderRecipeLibrary() {
      console.log(
      'Rendering Library:',
      recipes.length
    );
      let filtered =
        [...recipes];
    
      const category =
        libraryCategory.value;
    
      const style =
        libraryStyle.value;
    
      const search =
        librarySearch.value
          .toLowerCase();
    
      if (
        category !== 'all'
      ) {
    
        filtered =
          filtered.filter(recipe =>
            recipe.category === category
          );
    
      }
    
      if (
        style &&
        style !== 'all'
      ) {
    
        filtered =
          filtered.filter(recipe =>
            recipe.style === style
          );
    
      }
    
      if (search) {
    
        filtered =
          filtered.filter(recipe =>
            recipe.name
              .toLowerCase()
              .includes(search)
          );
    
      }
    
     recipeList.innerHTML =
      filtered.map(recipe => `
    
        <div
          class="recipe-card"
          data-id="${recipe.id}">
    
          <strong>
            ${recipe.name}
          </strong>
    
          <div>
            ${recipe.category || 'Unknown'}
          </div>
    
          <div>
            ${recipe.style || 'Unknown'}
          </div>
    
        </div>
    
      `).join('');
  
  recipeList
    .querySelectorAll('.recipe-card')
    .forEach(card => {
  
      card.addEventListener(
        'click',
        () => {
  
          recipeList
            .querySelectorAll('.recipe-card')
            .forEach(c =>
              c.classList.remove('selected')
            );
          
          card.classList.add('selected');
          recipeSelect.value =
            card.dataset.id;
          calculate();
          document
            .querySelector('#recipe-info')
            .scrollIntoView({
              behavior: 'smooth'
            });
        }
      );
  
    });
}
  
function updateRecipeInfo(recipe) {

    if (!recipe) {
      recipeInfo.hidden = true;
      return;
    }
  
    recipeName.textContent =
      recipe.name || '';
  
    recipeDescription.textContent =
      recipe.description || '';
  
    recipeCategory.textContent =
      recipe.category || '';
  
    recipeStyle.textContent =
      recipe.style || '';
  
    recipeHydration.textContent =
      recipe.hydration
        ? `${recipe.hydration}%`
        : '';
  
    recipeTags.textContent =
      (recipe.tags || [])
        .map(tag => `#${tag}`)
        .join(' ');
  
    recipePrepTime.textContent =
      recipe.prepTimeMinutes
        ? `${recipe.prepTimeMinutes} min`
        : 'Unknown';
  
    recipeBakeTime.textContent =
      recipe.bakeTimeMinutes
        ? `${recipe.bakeTimeMinutes} min`
        : 'Unknown';
  
    if (
      recipe.fermentationMinHours &&
      recipe.fermentationMaxHours
    ) {
  
      if (
        recipe.fermentationMinHours ===
        recipe.fermentationMaxHours
      ) {
  
        recipeFermentationTop.textContent =
          `${recipe.fermentationMinHours} hrs`;
  
      } else {
  
        recipeFermentationTop.textContent =
          `${recipe.fermentationMinHours}-${recipe.fermentationMaxHours} hrs`;
  
      }
  
    } else {
  
      recipeFermentationTop.textContent =
        'Unknown';
  
    }
  
    recipeBestFor.textContent =
      recipe.bestFor || '';
  
    recipeSource.textContent =
      `${recipe.sourceName || ''} (${recipe.sourceType || ''})`;
  
    if (recipe.sourceUrl) {
  
      recipeSourceLink.href =
        recipe.sourceUrl;
  
      recipeSourceLink.hidden = false;
  
    } else {
  
      recipeSourceLink.hidden = true;
  
    }
  
    recipeInstructions.innerHTML = '';
  
    (recipe.instructions || [])
      .forEach(step => {
  
        const li =
          document.createElement('li');
  
        li.textContent = step;
  
        recipeInstructions.appendChild(li);
  
      });
  
    recipeInfo.hidden = false;
}

function calculate() {
  const recipe = recipes.find((item) => item.id === recipeSelect.value);
  updateRecipeInfo(recipe);
  const quantity = Number(quantityInput.value);
  const size = document.querySelector('#size').value;
  const yeastType = document.querySelector('#yeast-type').value;

  if (!recipe || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    results.hidden = true;
    status.textContent = recipe ? 'Choose a quantity from 1 to 20.' : '';
    status.classList.toggle('error', Boolean(recipe));
    return;
  }

  const ballWeight = recipe.ballWeights[size];
  if (!ballWeight) {
    results.hidden = true;
    status.textContent = `This recipe has no ball weight for ${size} inch.`;
    status.classList.add('error');
    return;
  }

  // Recipe percentages are based on flour weight. Yeast is stored as instant yeast.
  const yeastPercent = recipe.instantYeast * yeastFactors[yeastType];
  const percentageTotal = 100 + recipe.hydration + recipe.salt + (recipe.sugar || 0) + (recipe.oil || 0) + yeastPercent;
  const doughBallWeight = ballWeight;
  const totalDoughWeight = doughBallWeight * quantity;
  const flour = totalDoughWeight * 100 / percentageTotal;
  const batch = {
      'Dough ball weight': doughBallWeight,
      'Total dough weight': totalDoughWeight,
      Flour: flour,
      Water: flour * recipe.hydration / 100,
      Salt: flour * recipe.salt / 100,
    };
  
  if (recipe.sugar)
    batch.Sugar = flour * recipe.sugar / 100;
  
  if (recipe.oil)
    batch.Oil = flour * recipe.oil / 100;
  
  batch.Yeast = flour * yeastPercent / 100;

  const rows = Object.entries(batch).map(([name, amount]) => {
    const precision = name === 'Yeast' ? 1 : 0;
    const totalClass = name === 'Total dough weight' ? ' class="total"' : '';
    return `<div${totalClass}><dt>${name}</dt><dd>${formatGrams(amount, precision)}</dd></div>`;
  });

  ingredients.innerHTML = rows.join('');
  batchSummary.textContent = `${quantity} × ${size} inch · ${recipe.name} · ${document.querySelector('#oven').selectedOptions[0].text}`;
  results.hidden = false;
  status.textContent = '';
  status.classList.remove('error');
}

async function loadRecipes() {
  try {
    const response = await fetch('data/recipes.json');
    if (!response.ok) throw new Error(`Recipe data request failed (${response.status}).`);
    recipes = await response.json();
    console.log(
      'Recipes Loaded:',
      recipes.length
    );
    if (!Array.isArray(recipes) || recipes.length === 0) throw new Error('No recipes are available.');

    recipeSelect.replaceChildren(...recipes.map((recipe) => {
      const option = document.createElement('option');
      option.value = recipe.id;
      option.textContent = recipe.name;
      return option;
    }));
    calculate();
    
    renderRecipeLibrary();
  } catch (error) {
    recipeSelect.replaceChildren(new Option('Recipes unavailable', ''));
    status.textContent = 'Could not load recipes. Make sure the app is served over HTTP and try again.';
    status.classList.add('error');
    console.error(error);
  }
}

form.addEventListener('input', calculate);
form.addEventListener('change', calculate);
builderCategory.addEventListener(
  'change',
  updateBuilderStyles
);
builderCategory.addEventListener(
  'change',
  updateCategoryFields
);
libraryCategory.addEventListener(
      'change',
      () => {
    
        updateLibraryStyles();
    
        renderRecipeLibrary();
    
    }
);
    
libraryStyle.addEventListener(
      'change',
      renderRecipeLibrary
);
    
librarySearch.addEventListener(
      'input',
      renderRecipeLibrary
);
addIngredientButton.addEventListener(
  'click',
  addIngredientRow
);
loadRecipes();

updateBuilderStyles();
updateCategoryFields();

const generatedJson =
  document.querySelector('#generated-json');


document
  .querySelector('#generate-json')
  .addEventListener('click', generateRecipeJson);

document
  .querySelector('#copy-json')
  .addEventListener('click', async () => {

    await navigator.clipboard.writeText(
      generatedJson.textContent
    );

    alert('JSON copied to clipboard');
  });

function generateRecipeJson() {

  const recipe = {

    id:
      document
        .querySelector('#builder-name')
        .value
        .trim()
        .toLowerCase()
        .replaceAll(' ', '_'),

    name:
      document
        .querySelector('#builder-name')
        .value,

    author:
      document
        .querySelector('#builder-author')
        .value,
    yieldCount: Number(
      document.querySelector('#builder-yield').value
    ),

    category:
      document
        .querySelector('#builder-category')
        .value,

    tags:
      document
        .querySelector('#builder-tags')
        .value
        .split(',')
        .map(t => t.trim())
        .filter(Boolean),

    style:
      document
        .querySelector('#builder-style')
        .value,

    sourceName:
      document
        .querySelector('#builder-source-name')
        .value,

    sourceType:
      document
        .querySelector('#builder-source-type')
        .value,

    sourceUrl:
      document
        .querySelector('#builder-source-url')
        .value,

    description:
      document
        .querySelector('#builder-description')
        .value,

    prepTimeMinutes:
      Number(
        document.querySelector('#builder-prep').value
      ),

    bakeTimeMinutes:
      Number(
        document.querySelector('#builder-bake').value
     ),

    fermentationMinHours:
      Number(
        document.querySelector('#builder-ferment-min').value
      ),

    fermentationMaxHours:
      Number(
        document.querySelector('#builder-ferment-max').value
      ),

    hydration:
      Number(
        document.querySelector('#builder-hydration').value
      ),

    salt:
      Number(
        document.querySelector('#builder-salt').value
      ),

    sugar:
      Number(
        document.querySelector('#builder-sugar').value
      ),

    oil:
      Number(
        document.querySelector('#builder-oil').value
      ),

    instantYeast:
      Number(
        document.querySelector('#builder-yeast').value
      ),

    bestFor:
      document
        .querySelector('#builder-best-for')
        .value,

    rating:
      Number(
        document.querySelector('#builder-rating').value
      ),

    notes:
      document
        .querySelector('#builder-notes')
        .value,

    instructions:
      document
        .querySelector('#builder-instructions')
        .value
        .split('\n')
        .map(step => step.trim())
        .filter(Boolean),

    ballWeights: {
      "12":
        Number(
          document.querySelector('#builder-12').value
        ),
      "14":
        Number(
          document.querySelector('#builder-14').value
        ),
      "16":
        Number(
          document.querySelector('#builder-16').value
        )
    }
  };

  generatedJson.textContent =
    JSON.stringify(recipe, null, 2);
}
function addIngredientRow() {

  const row =
    document.createElement('div');

  row.className =
    'ingredient-row';

  row.innerHTML = `

      <select class="ingredient-type">
    
        <option value="flour">
          Flour
        </option>
    
        <option value="water">
          Water
        </option>
    
        <option value="salt">
          Salt
        </option>
    
        <option value="sugar">
          Sugar
        </option>
    
        <option value="oil">
          Oil
        </option>
    
        <option value="yeast">
          Yeast
        </option>
    
        <option value="other">
          Other
        </option>
    
      </select>
    
      <input
        class="ingredient-name"
        placeholder="Ingredient Name">
    
      <input
        class="ingredient-amount"
        type="number"
        step="0.01"
        placeholder="Amount">
    
      <select
        class="ingredient-unit">
    
        <option value="g">
          g
        </option>
    
      </select>
    
    `;

  ingredientSection.appendChild(row);

}
function calculateFormula() {

  const rows =
    document.querySelectorAll(
      '.ingredient-row'
    );

  let flour = 0;
  let water = 0;
  let salt = 0;
  let sugar = 0;
  let oil = 0;
  let yeast = 0;

  rows.forEach(row => {

    const type =
      row.querySelector(
        '.ingredient-type'
      ).value;

    const amount =
      Number(
        row
          .querySelector('.ingredient-amount')
          .value
      ) || 0;

    if (type === 'flour')
      flour += amount;
    
    if (type === 'water')
      water += amount;
    
    if (type === 'salt')
      salt += amount;
    
    if (type === 'sugar')
      sugar += amount;
    
    if (type === 'oil')
      oil += amount;
    
    if (type === 'yeast')
      yeast += amount;

  });

  if (!flour) {
    return;
  }

  formulaHydration.textContent =
    `${(
      water / flour * 100
    ).toFixed(1)}%`;

  formulaSalt.textContent =
    `${(
      salt / flour * 100
    ).toFixed(1)}%`;

  formulaSugar.textContent =
    `${(
      sugar / flour * 100
    ).toFixed(1)}%`;

  formulaOil.textContent =
    `${(
      oil / flour * 100
    ).toFixed(1)}%`;

  formulaYeast.textContent =
    `${(
      yeast / flour * 100
    ).toFixed(2)}%`;

}

document.addEventListener(
  'input',
  event => {

    if (
      event.target.classList.contains(
        'ingredient-name'
      ) ||
      event.target.classList.contains(
        'ingredient-amount'
      )
    ) {

      calculateFormula();

    }

  }
);
document.addEventListener(
  'input',
  event => {

    if (
      event.target.classList.contains(
        'ingredient-name'
      ) ||
      event.target.classList.contains(
        'ingredient-amount'
      )
    ) {

      calculateFormula();

    }

  }
);


