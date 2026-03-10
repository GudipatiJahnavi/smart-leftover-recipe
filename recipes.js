// recipes database - i made this file separate so its easier to add more recipes later
// each recipe has a list of ingredients it needs and some basic info

const recipesData = [
    {
        id: 1,
        name: "Egg Fried Rice",
        ingredients: ["egg", "rice", "onion", "garlic", "soy sauce", "oil"],
        requiredIngredients: ["egg", "rice"],
        description: "Simple and quick fried rice. Perfect for leftover rice!",
        time: "15 mins",
        difficulty: "Easy",
        steps: [
            "Heat oil in a pan on medium-high flame",
            "Add chopped garlic and onion, fry for 2 mins",
            "Push everything to one side, crack eggs and scramble them",
            "Add leftover rice and mix everything together",
            "Add soy sauce and salt to taste",
            "Cook for 3-4 more minutes and serve hot"
        ],
        emoji: "🍳"
    },
    {
        id: 2,
        name: "Chapati Roll",
        ingredients: ["chapati", "egg", "onion", "tomato", "chilli sauce", "salt"],
        requiredIngredients: ["chapati"],
        description: "Street style egg roll using leftover chapati. Tastes amazing!",
        time: "10 mins",
        difficulty: "Easy",
        steps: [
            "Beat one egg with salt and pepper",
            "Heat chapati on tawa, pour egg mix on top",
            "Let it cook till egg sets on chapati",
            "Add sliced onions, tomato and chilli sauce",
            "Roll it up tightly",
            "Cut in half and serve"
        ],
        emoji: "🌯"
    },
    {
        id: 3,
        name: "Dal Tadka",
        ingredients: ["dal", "onion", "tomato", "garlic", "cumin", "turmeric", "oil"],
        requiredIngredients: ["dal"],
        description: "Classic dal tadka that goes with everything. Never gets old.",
        time: "25 mins",
        difficulty: "Medium",
        steps: [
            "Pressure cook dal with turmeric and salt (3 whistles)",
            "In a pan heat oil, add cumin seeds",
            "Add chopped onion, fry till golden",
            "Add garlic and tomatoes, cook till mashy",
            "Pour this tadka over cooked dal",
            "Mix well and garnish with coriander"
        ],
        emoji: "🍲"
    },
    {
        id: 4,
        name: "Aloo Paratha",
        ingredients: ["potato", "wheat flour", "onion", "green chilli", "coriander", "oil"],
        requiredIngredients: ["potato", "wheat flour"],
        description: "Stuffed potato flatbread. Best breakfast ever honestly.",
        time: "30 mins",
        difficulty: "Medium",
        steps: [
            "Boil and mash potatoes properly",
            "Mix with chopped onion, chilli, coriander and spices",
            "Make dough with wheat flour and water",
            "Roll small circle, put stuffing in middle",
            "Seal and roll out carefully (dont let stuffing come out)",
            "Cook on tawa with ghee/butter on both sides"
        ],
        emoji: "🫓"
    },
    {
        id: 5,
        name: "Vegetable Poha",
        ingredients: ["poha", "potato", "onion", "peas", "mustard seeds", "turmeric", "lemon"],
        requiredIngredients: ["poha"],
        description: "Light and filling breakfast. My mom makes this every Sunday.",
        time: "20 mins",
        difficulty: "Easy",
        steps: [
            "Wash poha and let it sit for 5 mins",
            "Heat oil, add mustard seeds and curry leaves",
            "Add onion and potato cubes, cook for 5 mins",
            "Add peas and turmeric",
            "Add poha and mix gently",
            "Squeeze lemon juice and serve with sev on top"
        ],
        emoji: "🥣"
    },
    {
        id: 6,
        name: "Tomato Soup",
        ingredients: ["tomato", "onion", "garlic", "butter", "cream", "salt", "pepper"],
        requiredIngredients: ["tomato"],
        description: "Creamy tomato soup for rainy days. Super comforting!",
        time: "20 mins",
        difficulty: "Easy",
        steps: [
            "Roughly chop tomatoes and onions",
            "Cook them with garlic in butter for 10 mins",
            "Blend everything smoothly",
            "Strain if you want a smooth soup",
            "Add cream, salt and pepper",
            "Heat again and serve with bread"
        ],
        emoji: "🍅"
    },
    {
        id: 7,
        name: "Paneer Bhurji",
        ingredients: ["paneer", "onion", "tomato", "capsicum", "spices", "oil"],
        requiredIngredients: ["paneer"],
        description: "Scrambled paneer dish. Great with rotis or just bread.",
        time: "15 mins",
        difficulty: "Easy",
        steps: [
            "Crumble the paneer with your hands",
            "Heat oil, add onion and fry",
            "Add tomato and capsicum, cook till soft",
            "Add all spices - salt, red chilli, garam masala",
            "Add crumbled paneer and mix well",
            "Cook for 5 mins, garnish with coriander"
        ],
        emoji: "🧀"
    },
    {
        id: 8,
        name: "Bread Upma",
        ingredients: ["bread", "onion", "tomato", "mustard seeds", "curry leaves", "green chilli"],
        requiredIngredients: ["bread"],
        description: "Using stale bread to make something amazing. Zero waste cooking!",
        time: "15 mins",
        difficulty: "Easy",
        steps: [
            "Cut bread into small cubes",
            "Heat oil, add mustard seeds and curry leaves",
            "Add onion and green chilli, fry 3 mins",
            "Add tomato and cook till soft",
            "Add bread pieces and mix carefully",
            "Add salt and lemon juice, serve immediately"
        ],
        emoji: "🍞"
    },
    {
        id: 9,
        name: "Mixed Veg Curry",
        ingredients: ["potato", "carrot", "beans", "peas", "onion", "tomato", "spices"],
        requiredIngredients: ["potato", "carrot"],
        description: "Throw any veggies you have into this curry. Works every time.",
        time: "30 mins",
        difficulty: "Medium",
        steps: [
            "Chop all vegetables into similar sized pieces",
            "Make onion-tomato masala base",
            "Add spices - turmeric, coriander powder, garam masala",
            "Add vegetables and mix with masala",
            "Add water as needed, cover and cook",
            "Cook till vegetables are tender, serve with rice or roti"
        ],
        emoji: "🥘"
    },
    {
        id: 10,
        name: "Banana Pancakes",
        ingredients: ["banana", "egg", "wheat flour", "milk", "sugar", "butter"],
        requiredIngredients: ["banana", "egg"],
        description: "Overripe bananas? Make these pancakes. They're so good!",
        time: "20 mins",
        difficulty: "Easy",
        steps: [
            "Mash ripe bananas in a bowl",
            "Add egg and mix together",
            "Add flour, milk and little sugar",
            "Mix into smooth batter (dont overmix)",
            "Cook on buttered pan on medium heat",
            "Flip when bubbles appear, serve with honey"
        ],
        emoji: "🥞"
    },
    {
        id: 11,
        name: "Spinach Dal",
        ingredients: ["dal", "spinach", "garlic", "onion", "tomato", "cumin", "ghee"],
        requiredIngredients: ["dal", "spinach"],
        description: "Palak dal - healthy and delicious. Good way to use up spinach.",
        time: "30 mins",
        difficulty: "Easy",
        steps: [
            "Cook dal in pressure cooker",
            "Wash and roughly chop spinach",
            "Make tadka with ghee, cumin and garlic",
            "Add onion, tomato to tadka",
            "Add cooked dal and spinach",
            "Cook together for 10 mins till spinach wilts"
        ],
        emoji: "🥬"
    },
    {
        id: 12,
        name: "Omelette Sandwich",
        ingredients: ["egg", "bread", "onion", "tomato", "cheese", "butter", "salt"],
        requiredIngredients: ["egg", "bread"],
        description: "The most satisfying quick meal. Cant go wrong with this.",
        time: "10 mins",
        difficulty: "Easy",
        steps: [
            "Beat eggs with salt and pepper",
            "Make omelette in butter with onion and tomato filling",
            "Toast bread slices",
            "Place omelette on bread",
            "Add cheese slice on top",
            "Cover with second bread slice and press gently"
        ],
        emoji: "🥪"
    },
    {
        id: 13,
        name: "Khichdi",
        ingredients: ["rice", "dal", "turmeric", "ghee", "cumin", "salt"],
        requiredIngredients: ["rice", "dal"],
        description: "The ultimate comfort food. Simple and very filling.",
        time: "20 mins",
        difficulty: "Easy",
        steps: [
            "Wash rice and dal together",
            "Heat ghee in pressure cooker",
            "Add cumin seeds and let them splutter",
            "Add rice, dal and turmeric",
            "Add 3 cups water and salt",
            "Pressure cook for 3 whistles, serve hot with pickle"
        ],
        emoji: "🍚"
    },
    {
        id: 14,
        name: "Aloo Matar",
        ingredients: ["potato", "peas", "onion", "tomato", "ginger", "garlic", "spices"],
        requiredIngredients: ["potato", "peas"],
        description: "Classic aloo matar. Best side dish with rotis!",
        time: "25 mins",
        difficulty: "Easy",
        steps: [
            "Cube potatoes and keep aside",
            "Heat oil, add chopped onion",
            "Add ginger-garlic paste",
            "Add tomatoes and cook till oil separates",
            "Add potato cubes and peas with spices",
            "Add little water, cover and cook till potatoes are done"
        ],
        emoji: "🥔"
    },
    {
        id: 15,
        name: "Carrot Halwa",
        ingredients: ["carrot", "milk", "sugar", "ghee", "cardamom", "cashews"],
        requiredIngredients: ["carrot", "milk"],
        description: "Gajar halwa! A bit time consuming but totally worth it.",
        time: "45 mins",
        difficulty: "Medium",
        steps: [
            "Grate carrots finely",
            "Cook grated carrots in milk on low flame",
            "Stir continuously until milk evaporates (takes time, be patient!)",
            "Add sugar and ghee",
            "Add cardamom powder and mix well",
            "Garnish with fried cashews and serve"
        ],
        emoji: "🥕"
    },
    {
        id: 16,
        name: "Mushroom Masala",
        ingredients: ["mushroom", "onion", "tomato", "capsicum", "cream", "spices", "butter"],
        requiredIngredients: ["mushroom"],
        description: "Rich mushroom curry. Tastes restaurant style at home!",
        time: "25 mins",
        difficulty: "Medium",
        steps: [
            "Clean and slice mushrooms",
            "Make onion-tomato gravy with butter",
            "Add all spices and capsicum",
            "Add mushroom slices and toss well",
            "Add cream for richness",
            "Cook for 10 mins, serve with naan or rice"
        ],
        emoji: "🍄"
    },
    {
        id: 17,
        name: "Besan Cheela",
        ingredients: ["besan", "onion", "tomato", "green chilli", "coriander", "oil"],
        requiredIngredients: ["besan"],
        description: "Savory gram flour pancakes. Quick and very filling breakfast.",
        time: "15 mins",
        difficulty: "Easy",
        steps: [
            "Mix besan with water to make thin batter",
            "Add chopped onion, tomato, chilli and coriander",
            "Add salt, turmeric and red chilli powder",
            "Pour batter on hot tawa and spread thin",
            "Drizzle oil on sides",
            "Cook both sides till golden, serve with chutney"
        ],
        emoji: "🫔"
    },
    {
        id: 18,
        name: "Sweet Corn Soup",
        ingredients: ["corn", "onion", "garlic", "cornstarch", "pepper", "salt", "butter"],
        requiredIngredients: ["corn"],
        description: "Restaurant style sweet corn soup at home. Very easy actually!",
        time: "20 mins",
        difficulty: "Easy",
        steps: [
            "Blend half the corn kernels roughly",
            "Boil water, add butter and garlic",
            "Add blended corn and remaining kernels",
            "Mix cornstarch in cold water and add to soup",
            "Stir continuously till soup thickens",
            "Season with salt and pepper, serve hot"
        ],
        emoji: "🌽"
    }
];

// available ingredients list for the input suggestions
const availableIngredients = [
    "egg", "rice", "chapati", "dal", "potato", "onion", "tomato", "garlic",
    "ginger", "bread", "paneer", "spinach", "carrot", "peas", "mushroom",
    "corn", "banana", "milk", "besan", "poha", "wheat flour", "capsicum",
    "beans", "cheese", "butter", "ghee", "cream", "coriander", "lemon",
    "sugar", "salt", "oil", "cumin", "turmeric", "cashews", "cardamom"
];