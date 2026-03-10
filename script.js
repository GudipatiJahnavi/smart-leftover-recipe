// script.js - main logic for leftover recipe generator
// this handles adding ingredients, finding recipes and showing results

// list of ingredients user has added
let myIngredients = [];

// get all dom elements we need
const ingredientInput = document.getElementById('ingredientInput');
const addBtn = document.getElementById('addBtn');
const tagsContainer = document.getElementById('tagsContainer');
const findBtn = document.getElementById('findBtn');
const clearBtn = document.getElementById('clearBtn');
const suggestionsBox = document.getElementById('suggestions');
const resultsSection = document.querySelector('.results-section');
const resultsContainer = document.getElementById('resultsContainer');
const resultCount = document.getElementById('resultCount');

// when user types, show suggestions from our ingredients list
ingredientInput.addEventListener('input', function() {
    const typed = this.value.trim().toLowerCase();
    
    if (typed.length < 1) {
        suggestionsBox.style.display = 'none';
        return;
    }

    // filter ingredients that match what user typed
    const matches = availableIngredients.filter(ing => 
        ing.toLowerCase().includes(typed) && !myIngredients.includes(ing)
    );

    if (matches.length === 0) {
        suggestionsBox.style.display = 'none';
        return;
    }

    // show suggestions
    suggestionsBox.innerHTML = '';
    matches.slice(0, 8).forEach(match => {
        const div = document.createElement('div');
        div.textContent = match;
        div.addEventListener('click', function() {
            addIngredient(match);
            ingredientInput.value = '';
            suggestionsBox.style.display = 'none';
        });
        suggestionsBox.appendChild(div);
    });

    suggestionsBox.style.display = 'block';
});

// hide suggestions if clicked somewhere else
document.addEventListener('click', function(e) {
    if (!e.target.closest('.input-section')) {
        suggestionsBox.style.display = 'none';
    }
});

// add ingredient when enter pressed
ingredientInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const val = this.value.trim().toLowerCase();
        if (val !== '') {
            addIngredient(val);
            this.value = '';
            suggestionsBox.style.display = 'none';
        }
    }
});

// add button click
addBtn.addEventListener('click', function() {
    const val = ingredientInput.value.trim().toLowerCase();
    if (val !== '') {
        addIngredient(val);
        ingredientInput.value = '';
        suggestionsBox.style.display = 'none';
    }
});

// function to actually add ingredient to our list and show tag
function addIngredient(ingredient) {
    ingredient = ingredient.toLowerCase().trim();

    // dont add duplicates
    if (myIngredients.includes(ingredient)) {
        // just shake the input a little to show its already added
        ingredientInput.style.borderColor = '#ff6b35';
        setTimeout(() => {
            ingredientInput.style.borderColor = '#e0e0e0';
        }, 1000);
        return;
    }

    // dont add empty strings
    if (ingredient === '') return;

    myIngredients.push(ingredient);
    renderTags();
}

// show all ingredient tags
function renderTags() {
    tagsContainer.innerHTML = '';

    if (myIngredients.length === 0) {
        return;
    }

    myIngredients.forEach(ing => {
        const tag = document.createElement('div');
        tag.className = 'tag';
        tag.innerHTML = `${ing} <span class="remove-tag" data-ing="${ing}">×</span>`;
        tagsContainer.appendChild(tag);
    });

    // add event listeners to remove buttons
    document.querySelectorAll('.remove-tag').forEach(btn => {
        btn.addEventListener('click', function() {
            const ingredient = this.getAttribute('data-ing');
            myIngredients = myIngredients.filter(ing => ing !== ingredient);
            renderTags();
        });
    });
}

// clear everything button
clearBtn.addEventListener('click', function() {
    myIngredients = [];
    renderTags();
    ingredientInput.value = '';
    resultsSection.style.display = 'none';
});

// quick add buttons (the chips/shortcut buttons)
document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const ing = this.getAttribute('data-ing');
        addIngredient(ing);
    });
});

// main function - find matching recipes
findBtn.addEventListener('click', function() {
    if (myIngredients.length === 0) {
        alert('Please add at least one ingredient first!');
        return;
    }

    findRecipes();
});

function findRecipes() {
    const matched = [];

    recipesData.forEach(recipe => {
        // check if user has at least one required ingredient
        const hasRequired = recipe.requiredIngredients.some(req => 
            myIngredients.some(ing => ing.includes(req) || req.includes(ing))
        );

        if (!hasRequired) return;

        // count how many ingredients user has for this recipe
        let haveCount = 0;
        let haveList = [];
        let missingList = [];

        recipe.ingredients.forEach(ing => {
            const userHasIt = myIngredients.some(userIng => 
                userIng.includes(ing) || ing.includes(userIng)
            );
            if (userHasIt) {
                haveCount++;
                haveList.push(ing);
            } else {
                missingList.push(ing);
            }
        });

        // calculate match percentage
        const matchPercent = Math.round((haveCount / recipe.ingredients.length) * 100);

        matched.push({
            recipe: recipe,
            matchPercent: matchPercent,
            haveList: haveList,
            missingList: missingList
        });
    });

    // sort by match percentage (highest first)
    matched.sort((a, b) => b.matchPercent - a.matchPercent);

    displayResults(matched);
}

function displayResults(results) {
    resultsSection.style.display = 'block';
    resultsContainer.innerHTML = '';

    // scroll down a bit to show results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (results.length === 0) {
        resultCount.textContent = '0 recipes';
        resultsContainer.innerHTML = `
            <div class="no-results">
                <span class="big-emoji">😅</span>
                <h3>Hmm, no recipes found!</h3>
                <p>Try adding more ingredients - maybe onion, tomato, potato or garlic? Those work with almost everything!</p>
            </div>
        `;
        return;
    }

    resultCount.textContent = `${results.length} recipe${results.length > 1 ? 's' : ''}`;

    results.forEach((item, index) => {
        const card = createRecipeCard(item, index);
        resultsContainer.appendChild(card);
    });
}

function createRecipeCard(item, index) {
    const { recipe, matchPercent, haveList, missingList } = item;

    // decide badge color based on match
    let badgeClass = 'low';
    let badgeText = 'Low match';
    if (matchPercent >= 70) {
        badgeClass = '';
        badgeText = 'Great match!';
    } else if (matchPercent >= 40) {
        badgeClass = 'medium';
        badgeText = 'Decent match';
    }

    // create ingredient tags html
    const ingTagsHtml = recipe.ingredients.map(ing => {
        const userHas = haveList.some(h => h === ing);
        return `<span class="ing-tag ${userHas ? 'ing-have' : 'ing-missing'}">${ing}</span>`;
    }).join('');

    // create steps html
    const stepsHtml = recipe.steps.map((step, i) => `<li>${step}</li>`).join('');

    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
        <div class="recipe-header">
            <span class="recipe-emoji">${recipe.emoji}</span>
            <div class="recipe-title-area">
                <h3>${recipe.name}</h3>
                <div class="recipe-meta">
                    <span>⏱ ${recipe.time}</span>
                    <span>👨‍🍳 ${recipe.difficulty}</span>
                </div>
            </div>
        </div>
        <span class="match-badge ${badgeClass}">${matchPercent}% match — ${badgeText}</span>
        <p class="recipe-description">${recipe.description}</p>
        <div class="ingredients-needed">
            <strong>Ingredients:</strong><br>
            ${ingTagsHtml}
            <p style="font-size:0.78rem; color:#aaa; margin-top:6px;">
                🟢 you have it &nbsp; 🔴 you need to get it
            </p>
        </div>
        <button class="toggle-steps-btn" data-id="${recipe.id}">📋 See Steps</button>
        <div class="steps-section" id="steps-${recipe.id}">
            <h4>How to make it:</h4>
            <ol>${stepsHtml}</ol>
        </div>
    `;

    // toggle steps visibility when button clicked
    const toggleBtn = card.querySelector('.toggle-steps-btn');
    const stepsDiv = card.querySelector(`#steps-${recipe.id}`);

    toggleBtn.addEventListener('click', function(e) {
        e.stopPropagation(); // dont trigger card click

        if (stepsDiv.style.display === 'block') {
            stepsDiv.style.display = 'none';
            toggleBtn.textContent = '📋 See Steps';
        } else {
            stepsDiv.style.display = 'block';
            toggleBtn.textContent = '🔼 Hide Steps';
        }
    });

    return card;
}