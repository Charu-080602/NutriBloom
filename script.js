const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
        const isExpanded = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isExpanded);
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

const bmiButton = document.getElementById("calculateBMI");

if (bmiButton) {
    bmiButton.addEventListener("click", function () {
        const weight = parseFloat(document.getElementById("weight")?.value);
        const height = parseFloat(document.getElementById("height")?.value);
        const result = document.getElementById("bmiResult");

        if (!result) return;

        if (!Number.isFinite(weight) || !Number.isFinite(height) ||
            weight <= 0 || height <= 0) {
            result.textContent = "Please enter a valid weight and height.";
            return;
        }

        const heightInMetres = height / 100;
        const bmi = weight / (heightInMetres * heightInMetres);

        let category = "";
        if (bmi < 18.5) {
            category = "Below the standard adult BMI range";
        } else if (bmi < 25) {
            category = "Within the standard adult BMI range";
        } else if (bmi < 30) {
            category = "Above the standard adult BMI range";
        } else {
            category = "In the higher adult BMI range";
        }

        result.textContent = `Your BMI is ${bmi.toFixed(1)} — ${category}.`;
    });
}

const MEAL_CATEGORY_ORDER = [
    "On waking up",
    "Breakfast",
    "Mid morning",
    "Lunch",
    "Mid evening",
    "Dinner",
    "Bed time"
];

const MEAL_DEFAULT_FOODS = {
    "On waking up": { foodName: "Warm lemon water", portion: "1 glass" },
    "Breakfast": { foodName: "Idli", portion: "2 pieces" },
    "Mid morning": { foodName: "Apple", portion: "1 piece" },
    "Lunch": { foodName: "Vegetable rice", portion: "1 cup" },
    "Mid evening": { foodName: "Sprouts salad", portion: "1 bowl" },
    "Dinner": { foodName: "Chapati", portion: "2 pieces" },
    "Bed time": { foodName: "Turmeric milk", portion: "1 cup" }
};

const FOOD_NUTRIENTS = {
    "warm lemon water": { serving: "1 glass", unit: "glass", qty: 1, calories: 12, protein: 0.1, carbs: 3.5, fat: 0.1 },
    "soaked almonds": { serving: "5 pieces", unit: "piece", qty: 5, calories: 35, protein: 1.3, carbs: 1.2, fat: 3 },
    "fenugreek water": { serving: "1 glass", unit: "glass", qty: 1, calories: 15, protein: 0.6, carbs: 2.5, fat: 0.2 },
    "jeera water": { serving: "1 glass", unit: "glass", qty: 1, calories: 10, protein: 0.3, carbs: 2, fat: 0.1 },
    "soaked raisins": { serving: "10 pieces", unit: "piece", qty: 10, calories: 25, protein: 0.3, carbs: 6.5, fat: 0 },
    "poha salad": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 210, protein: 5, carbs: 34, fat: 6 },
    "poha": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 180, protein: 4, carbs: 32, fat: 4.5 },
    "upma": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 195, protein: 5, carbs: 29, fat: 6.5 },
    "pongal": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 260, protein: 6.5, carbs: 38, fat: 9 },
    "ven pongal": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 260, protein: 6.5, carbs: 38, fat: 9 },
    "idli": { serving: "1 piece", unit: "piece", qty: 1, calories: 39, protein: 1.5, carbs: 8, fat: 0.2 },
    "dosa": { serving: "1 piece", unit: "piece", qty: 1, calories: 168, protein: 3.9, carbs: 29, fat: 3.7 },
    "masala dosa": { serving: "1 piece", unit: "piece", qty: 1, calories: 265, protein: 5.5, carbs: 38, fat: 9.5 },
    "medu vada": { serving: "1 piece", unit: "piece", qty: 1, calories: 97, protein: 3.2, carbs: 10.5, fat: 4.8 },
    "uttapam": { serving: "1 piece", unit: "piece", qty: 1, calories: 185, protein: 4.8, carbs: 28, fat: 5.5 },
    "oats": { serving: "1 cup", unit: "cup", qty: 1, calories: 158, protein: 5.5, carbs: 27, fat: 3.2 },
    "boiled egg": { serving: "1 piece", unit: "piece", qty: 1, calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3 },
    "egg": { serving: "1 piece", unit: "piece", qty: 1, calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3 },
    "apple": { serving: "1 piece", unit: "piece", qty: 1, calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
    "banana": { serving: "1 piece", unit: "piece", qty: 1, calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
    "papaya": { serving: "1 cup", unit: "cup", qty: 1, calories: 62, protein: 0.7, carbs: 15.7, fat: 0.4 },
    "orange": { serving: "1 piece", unit: "piece", qty: 1, calories: 62, protein: 1.2, carbs: 15.4, fat: 0.2 },
    "mango": { serving: "1 cup", unit: "cup", qty: 1, calories: 99, protein: 1.4, carbs: 25, fat: 0.6 },
    "buttermilk": { serving: "1 glass", unit: "glass", qty: 1, calories: 45, protein: 1.8, carbs: 5.5, fat: 1.4 },
    "coconut water": { serving: "1 glass", unit: "glass", qty: 1, calories: 46, protein: 1.7, carbs: 9, fat: 0.5 },
    "roasted chana": { serving: "30 g", unit: "g", qty: 30, calories: 110, protein: 6, carbs: 18, fat: 1.8 },
    "vegetable rice": { serving: "1 cup", unit: "cup", qty: 1, calories: 220, protein: 5, carbs: 42, fat: 3.5 },
    "steamed rice": { serving: "1 cup", unit: "cup", qty: 1, calories: 205, protein: 4.3, carbs: 45, fat: 0.4 },
    "curd rice": { serving: "1 cup", unit: "cup", qty: 1, calories: 215, protein: 6.2, carbs: 33, fat: 6.4 },
    "lemon rice": { serving: "1 cup", unit: "cup", qty: 1, calories: 250, protein: 5, carbs: 41, fat: 7.5 },
    "fried rice": { serving: "1 cup", unit: "cup", qty: 1, calories: 275, protein: 6.5, carbs: 43, fat: 8.5 },
    "veg biryani": { serving: "1 cup", unit: "cup", qty: 1, calories: 290, protein: 7, carbs: 44, fat: 9.5 },
    "chicken biryani": { serving: "1 cup", unit: "cup", qty: 1, calories: 360, protein: 21, carbs: 40, fat: 12.5 },
    "khichdi": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 210, protein: 7.5, carbs: 35, fat: 4.5 },
    "chapati": { serving: "1 piece", unit: "piece", qty: 1, calories: 104, protein: 3.1, carbs: 18, fat: 2.5 },
    "roti": { serving: "1 piece", unit: "piece", qty: 1, calories: 104, protein: 3.1, carbs: 18, fat: 2.5 },
    "paratha": { serving: "1 piece", unit: "piece", qty: 1, calories: 210, protein: 4.5, carbs: 28, fat: 8.5 },
    "sambar": { serving: "1 cup", unit: "cup", qty: 1, calories: 130, protein: 6, carbs: 20, fat: 3 },
    "dal tadka": { serving: "1 cup", unit: "cup", qty: 1, calories: 180, protein: 9, carbs: 24, fat: 5 },
    "rajma": { serving: "1 cup", unit: "cup", qty: 1, calories: 215, protein: 12.5, carbs: 34, fat: 3.5 },
    "chole": { serving: "1 cup", unit: "cup", qty: 1, calories: 240, protein: 11.5, carbs: 36, fat: 6.5 },
    "paneer": { serving: "100 g", unit: "g", qty: 100, calories: 265, protein: 18.3, carbs: 1.2, fat: 20.8 },
    "tofu": { serving: "100 g", unit: "g", qty: 100, calories: 76, protein: 8, carbs: 1.9, fat: 4.8 },
    "grilled chicken": { serving: "100 g", unit: "g", qty: 100, calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    "chicken curry": { serving: "1 cup", unit: "cup", qty: 1, calories: 260, protein: 24, carbs: 8, fat: 14 },
    "fish curry": { serving: "1 cup", unit: "cup", qty: 1, calories: 230, protein: 22, carbs: 7, fat: 12 },
    "grilled fish": { serving: "100 g", unit: "g", qty: 100, calories: 185, protein: 25, carbs: 0, fat: 8.5 },
    "vegetable soup": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 95, protein: 3, carbs: 16, fat: 2 },
    "green tea": { serving: "1 cup", unit: "cup", qty: 1, calories: 2, protein: 0, carbs: 0.4, fat: 0 },
    "tea": { serving: "1 cup", unit: "cup", qty: 1, calories: 65, protein: 1.5, carbs: 9, fat: 2.2 },
    "coffee": { serving: "1 cup", unit: "cup", qty: 1, calories: 75, protein: 1.8, carbs: 10, fat: 2.8 },
    "sprouts salad": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 135, protein: 8.5, carbs: 20, fat: 2 },
    "sundal": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 155, protein: 7.5, carbs: 24, fat: 3.2 },
    "makhana": { serving: "1 bowl", unit: "bowl", qty: 1, calories: 110, protein: 3, carbs: 21, fat: 1.2 },
    "samosa": { serving: "1 piece", unit: "piece", qty: 1, calories: 160, protein: 3.2, carbs: 18, fat: 8.5 },
    "almonds": { serving: "30 g", unit: "g", qty: 30, calories: 173, protein: 6.3, carbs: 6.1, fat: 15 },
    "warm milk": { serving: "1 cup", unit: "cup", qty: 1, calories: 149, protein: 7.7, carbs: 11.7, fat: 8 },
    "turmeric milk": { serving: "1 cup", unit: "cup", qty: 1, calories: 160, protein: 7.8, carbs: 13.5, fat: 8.2 },
    "chamomile tea": { serving: "1 cup", unit: "cup", qty: 1, calories: 2, protein: 0, carbs: 0.5, fat: 0 },
    "soaked walnuts": { serving: "3 pieces", unit: "piece", qty: 3, calories: 98, protein: 2.3, carbs: 2.1, fat: 9.8 },
    "curd": { serving: "1 cup", unit: "cup", qty: 1, calories: 98, protein: 3.5, carbs: 4.7, fat: 4.3 }
};

const CATEGORY_ESTIMATES = [
    { keywords: ["biryani", "pulao", "fried rice", "khichdi"], data: { serving: "1 cup", unit: "cup", qty: 1, calories: 280, protein: 9, carbs: 42, fat: 9 } },
    { keywords: ["rice", "noodles", "pasta"], data: { serving: "1 cup", unit: "cup", qty: 1, calories: 215, protein: 5.5, carbs: 42, fat: 3.5 } },
    { keywords: ["dosa", "paratha", "naan", "kulcha", "roti", "chapati"], data: { serving: "1 piece", unit: "piece", qty: 1, calories: 165, protein: 4.5, carbs: 26, fat: 5 } },
    { keywords: ["chicken", "mutton", "fish", "prawn", "egg", "omelette"], data: { serving: "1 serving", unit: "serving", qty: 1, calories: 220, protein: 22, carbs: 4, fat: 12 } },
    { keywords: ["dal", "sambar", "curry", "gravy", "masala", "paneer", "tofu"], data: { serving: "1 cup", unit: "cup", qty: 1, calories: 230, protein: 11, carbs: 18, fat: 12.5 } },
    { keywords: ["water", "tea", "coffee", "juice", "milk", "lassi"], data: { serving: "1 glass", unit: "glass", qty: 1, calories: 70, protein: 2.5, carbs: 10, fat: 2 } },
    { keywords: ["salad", "soup", "fruit", "bowl", "sprouts"], data: { serving: "1 bowl", unit: "bowl", qty: 1, calories: 135, protein: 4.5, carbs: 20, fat: 3.5 } }
];

const mealDateInput = document.getElementById("mealDate");
const showMealFormBtn = document.getElementById("showMealForm");
const cancelMealFormBtn = document.getElementById("cancelMealForm");
const mealForm = document.getElementById("mealForm");
const mealTypeSelect = document.getElementById("mealType");
const mealList = document.getElementById("mealList");
const mealMessage = document.getElementById("mealMessage");

const foodNameInput = document.getElementById("foodName");
const portionInput = document.getElementById("portion");
const previewBox = document.getElementById("nutrientPreview");
const caloriesInput = document.getElementById("calories");
const proteinInput = document.getElementById("protein");
const carbsInput = document.getElementById("carbs");
const fatInput = document.getElementById("fat");

const STORAGE_KEY = "nutribloom_meals_v1";
const API_CACHE_KEY = "nutribloom_api_foods_v1";

let manualNutrientsEdited = false;
let apiLookupTimer = null;
let activeController = null;

function getTodayISO() {
    return new Date().toISOString().slice(0, 10);
}

function loadAllMeals() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function saveAllMeals(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        // Ignore storage quota errors
    }
}

function loadApiCache() {
    try {
        return JSON.parse(localStorage.getItem(API_CACHE_KEY)) || {};
    } catch {
        return {};
    }
}

function saveApiCache(cache) {
    try {
        localStorage.setItem(API_CACHE_KEY, JSON.stringify(cache));
    } catch {
        // Ignore storage quota errors
    }
}

function formatNum(value) {
    return (Math.round(value * 10) / 10).toFixed(1).replace(/\.0$/, "");
}

function findLocalOrEstimate(rawName) {
    const key = rawName.trim().toLowerCase();
    if (!key) return null;

    if (FOOD_NUTRIENTS[key]) {
        return { key, data: FOOD_NUTRIENTS[key], source: "local" };
    }

    const partialKey = Object.keys(FOOD_NUTRIENTS).find((k) => key.includes(k) || k.includes(key));
    if (partialKey) {
        return { key: partialKey, data: FOOD_NUTRIENTS[partialKey], source: "local" };
    }

    const apiCache = loadApiCache();
    if (apiCache[key]) {
        return { key, data: apiCache[key], source: "api" };
    }

    const category = CATEGORY_ESTIMATES.find((c) => c.keywords.some((word) => key.includes(word)));
    if (category) {
        return { key, data: category.data, source: "estimate" };
    }

    return {
        key,
        data: { serving: "1 serving", unit: "serving", qty: 1, calories: 180, protein: 6, carbs: 24, fat: 6.5 },
        source: "estimate"
    };
}

function getPortionMultiplier(portionText, baseData) {
    const cleaned = (portionText || "").trim().toLowerCase();
    const match = cleaned.match(/^(\d*\.?\d+)/);
    if (!match) return 1;
    const qty = parseFloat(match[1]);
    if (!Number.isFinite(qty) || qty <= 0) return 1;

    if (baseData.unit === "g" && /\b(kg|kilogram)\b/.test(cleaned)) {
        return (qty * 1000) / (baseData.qty || 100);
    }
    return qty / (baseData.qty || 1);
}

function updatePreviewBox(cal, pro, carb, fat) {
    if (!previewBox) return;
    const calEl = document.getElementById("previewCalories");
    const proEl = document.getElementById("previewProtein");
    const carbEl = document.getElementById("previewCarbs");
    const fatEl = document.getElementById("previewFat");

    if (calEl) calEl.textContent = `${formatNum(cal)} kcal`;
    if (proEl) proEl.textContent = `${formatNum(pro)} g`;
    if (carbEl) carbEl.textContent = `${formatNum(carb)} g`;
    if (fatEl) fatEl.textContent = `${formatNum(fat)} g`;
    previewBox.classList.remove("hidden");
}

function applyNutrientData(key, data, source, forceAutoFill = false) {
    if (!portionInput || !caloriesInput || !proteinInput || !carbsInput || !fatInput) return;

    if (!portionInput.value.trim()) {
        portionInput.value = data.serving;
    }

    if (forceAutoFill || !manualNutrientsEdited) {
        const mult = getPortionMultiplier(portionInput.value, data);
        const cal = Number((data.calories * mult).toFixed(1));
        const pro = Number((data.protein * mult).toFixed(1));
        const carb = Number((data.carbs * mult).toFixed(1));
        const fat = Number((data.fat * mult).toFixed(1));

        caloriesInput.value = cal;
        proteinInput.value = pro;
        carbsInput.value = carb;
        fatInput.value = fat;

        updatePreviewBox(cal, pro, carb, fat);

        if (mealMessage) {
            if (source === "local") {
                mealMessage.textContent = `Auto-filled for "${key}" (${portionInput.value.trim()}). Edit pannalam.`;
            } else if (source === "api") {
                mealMessage.textContent = `Online data filled for "${key}" (${portionInput.value.trim()}). Edit pannalam.`;
            } else {
                mealMessage.textContent = `Estimated values for "${key}" (${portionInput.value.trim()}). Searching online / edit pannalam.`;
            }
        }
    }
}

async function fetchOpenFoodFacts(query) {
    if (activeController) {
        activeController.abort();
    }
    activeController = new AbortController();

    const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=5`;
    const res = await fetch(url, { signal: activeController.signal });
    if (!res.ok) throw new Error("API response not ok");

    const json = await res.json();
    const products = Array.isArray(json.products) ? json.products : [];

    const match = products.find((p) => {
        const n = p.nutriments || {};
        return Number.isFinite(Number(n["energy-kcal_100g"])) || Number.isFinite(Number(n.proteins_100g));
    });

    if (!match) return null;

    const n = match.nutriments || {};
    const cal = Number(n["energy-kcal_100g"]) || 0;
    const pro = Number(n.proteins_100g) || 0;
    const carb = Number(n.carbohydrates_100g) || 0;
    const fat = Number(n.fat_100g) || 0;

    if (cal === 0 && pro === 0 && carb === 0 && fat === 0) return null;

    return {
        serving: "100 g",
        unit: "g",
        qty: 100,
        calories: Number(cal.toFixed(1)),
        protein: Number(pro.toFixed(1)),
        carbs: Number(carb.toFixed(1)),
        fat: Number(fat.toFixed(1))
    };
}

function scheduleOnlineLookup(rawName) {
    clearTimeout(apiLookupTimer);
    const key = rawName.trim().toLowerCase();
    if (key.length < 3 || FOOD_NUTRIENTS[key]) return;

    const cache = loadApiCache();
    if (cache[key]) return;

    apiLookupTimer = setTimeout(async () => {
        try {
            const apiData = await fetchOpenFoodFacts(key);
            if (!apiData) return;

            const updatedCache = loadApiCache();
            updatedCache[key] = apiData;
            saveApiCache(updatedCache);

            if ((foodNameInput?.value || "").trim().toLowerCase() === key && !manualNutrientsEdited) {
                if (portionInput && !portionInput.value.trim()) {
                    portionInput.value = apiData.serving;
                }
                applyNutrientData(key, apiData, "api", true);
            }
        } catch {
            // Keep local/category estimate silently if offline or aborted
        }
    }, 550);
}

function syncNutrientsFromFoodAndPortion(forceAutoFill = false, triggerApi = true) {
    if (!foodNameInput || !portionInput || !caloriesInput || !proteinInput || !carbsInput || !fatInput) return;

    const raw = foodNameInput.value.trim();
    if (!raw) {
        previewBox?.classList.add("hidden");
        if (mealMessage) mealMessage.textContent = "";
        return;
    }

    const match = findLocalOrEstimate(raw);
    if (match) {
        applyNutrientData(match.key, match.data, match.source, forceAutoFill);
        if (triggerApi && match.source === "estimate") {
            scheduleOnlineLookup(raw);
        }
    }
}

function renderMeals() {
    if (!mealList) return;

    const date = (mealDateInput && mealDateInput.value) || getTodayISO();
    const allMeals = loadAllMeals();
    const meals = allMeals[date] || [];

    const totals = meals.reduce(
        (acc, m) => ({
            calories: acc.calories + (Number(m.calories) || 0),
            protein: acc.protein + (Number(m.protein) || 0),
            carbs: acc.carbs + (Number(m.carbs) || 0),
            fat: acc.fat + (Number(m.fat) || 0)
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    const totalCalEl = document.getElementById("totalCalories");
    const totalProEl = document.getElementById("totalProtein");
    const totalCarbEl = document.getElementById("totalCarbs");
    const totalFatEl = document.getElementById("totalFat");

    if (totalCalEl) totalCalEl.textContent = formatNum(totals.calories);
    if (totalProEl) totalProEl.textContent = formatNum(totals.protein);
    if (totalCarbEl) totalCarbEl.textContent = formatNum(totals.carbs);
    if (totalFatEl) totalFatEl.textContent = formatNum(totals.fat);

    if (!meals.length) {
        mealList.innerHTML = '<p>No meals logged yet. Click "Add a Meal" to get started.</p>';
        return;
    }

    const sortedMeals = [...meals].sort((a, b) => {
        const idxA = MEAL_CATEGORY_ORDER.indexOf(a.mealType);
        const idxB = MEAL_CATEGORY_ORDER.indexOf(b.mealType);
        return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
    });

    mealList.innerHTML = sortedMeals
        .map(
            (m) => `
            <div class="meal-entry" data-id="${m.id}">
                <div>
                    <h4>${m.mealType}: ${m.foodName}</h4>
                    <p>${m.portion} · ${formatNum(m.calories)} kcal · P: ${formatNum(m.protein)}g · C: ${formatNum(m.carbs)}g · F: ${formatNum(m.fat)}g</p>
                </div>
                <button type="button" class="delete-meal" data-id="${m.id}">Delete</button>
            </div>`
        )
        .join("");
}

if (mealDateInput) {
    mealDateInput.value = getTodayISO();
    mealDateInput.addEventListener("change", renderMeals);
}

mealTypeSelect?.addEventListener("change", () => {
    const selected = mealTypeSelect.value;
    const preset = MEAL_DEFAULT_FOODS[selected];
    if (!preset || !foodNameInput || !portionInput) return;

    if (!foodNameInput.value.trim()) {
        foodNameInput.value = preset.foodName;
        portionInput.value = preset.portion;
        manualNutrientsEdited = false;
        syncNutrientsFromFoodAndPortion(true, true);
    }
});

foodNameInput?.addEventListener("input", () => {
    manualNutrientsEdited = false;
    syncNutrientsFromFoodAndPortion(true, true);
});
foodNameInput?.addEventListener("change", () => {
    manualNutrientsEdited = false;
    syncNutrientsFromFoodAndPortion(true, true);
});

portionInput?.addEventListener("input", () => {
    manualNutrientsEdited = false;
    syncNutrientsFromFoodAndPortion(true, false);
});

[caloriesInput, proteinInput, carbsInput, fatInput].forEach((input) => {
    input?.addEventListener("input", () => {
        manualNutrientsEdited = true;
        const cal = parseFloat(caloriesInput?.value) || 0;
        const pro = parseFloat(proteinInput?.value) || 0;
        const carb = parseFloat(carbsInput?.value) || 0;
        const fat = parseFloat(fatInput?.value) || 0;
        if (cal > 0 || pro > 0 || carb > 0 || fat > 0) {
            updatePreviewBox(cal, pro, carb, fat);
        }
    });
});

showMealFormBtn?.addEventListener("click", () => {
    if (!mealForm) return;
    manualNutrientsEdited = false;
    mealForm.classList.remove("hidden");
    if (mealMessage) mealMessage.textContent = "";
    mealTypeSelect?.focus();
});

cancelMealFormBtn?.addEventListener("click", () => {
    if (!mealForm) return;
    clearTimeout(apiLookupTimer);
    manualNutrientsEdited = false;
    mealForm.reset();
    previewBox?.classList.add("hidden");
    if (mealMessage) mealMessage.textContent = "";
    mealForm.classList.add("hidden");
});

mealForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const date = (mealDateInput && mealDateInput.value) || getTodayISO();
    const entry = {
        id: String(Date.now()),
        mealType: mealTypeSelect?.value || "Meal",
        foodName: (foodNameInput?.value || "").trim(),
        portion: (portionInput?.value || "").trim(),
        calories: parseFloat(caloriesInput?.value) || 0,
        protein: parseFloat(proteinInput?.value) || 0,
        carbs: parseFloat(carbsInput?.value) || 0,
        fat: parseFloat(fatInput?.value) || 0
    };

    const allMeals = loadAllMeals();
    allMeals[date] = [...(allMeals[date] || []), entry];
    saveAllMeals(allMeals);

    clearTimeout(apiLookupTimer);
    manualNutrientsEdited = false;
    mealForm.reset();
    previewBox?.classList.add("hidden");
    if (mealMessage) mealMessage.textContent = "Meal saved!";
    mealForm.classList.add("hidden");
    renderMeals();
});

mealList?.addEventListener("click", (event) => {
    const btn = event.target.closest(".delete-meal");
    if (!btn) return;

    const date = (mealDateInput && mealDateInput.value) || getTodayISO();
    const allMeals = loadAllMeals();
    allMeals[date] = (allMeals[date] || []).filter((m) => m.id !== btn.dataset.id);
    saveAllMeals(allMeals);
    renderMeals();
});

renderMeals();

(function initInlineChat() {
    const form = document.getElementById("inlineChatForm");
    const input = document.getElementById("inlineChatInput");
    const messagesEl = document.getElementById("inlineChatMessages");
    const statusEl = document.getElementById("inlineVoiceStatus");
    const micBtn = document.getElementById("inlineMicBtn");
    const voiceCallBtn = document.getElementById("inlineVoiceCallBtn");
    const recordBtn = document.getElementById("inlineRecordBtn");
    const speakLastBtn = document.getElementById("inlineSpeakLastBtn");
    const clearBtn = document.getElementById("inlineClearChatBtn");
    const notifyBtn = document.getElementById("inlineNotifyToggleBtn");
    const badgeEl = document.getElementById("inlineUnreadBadge");
    const toastEl = document.getElementById("inlineChatToast");
    const chatSection = document.getElementById("chat-voice");

    if (!form || !input || !messagesEl) return;

    const CHAT_KEY = "nutribloom_inline_chat_v1";
    const BASE_TITLE = document.title;
    let lastReply = "Vanakkam! Ask about meals, pre/post workout fuel, or tap Speak.";
    let unreadCount = 0;
    let alertsEnabled = true;
    let toastTimer = null;
    let audioCtx = null;
    let recognition = null;
    let listening = false;
    let callActive = false;
    let recorder = null;
    let chunks = [];
    let recording = false;

    function loadMsgs() {
        try {
            return JSON.parse(localStorage.getItem(CHAT_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveMsgs(list) {
        try {
            localStorage.setItem(CHAT_KEY, JSON.stringify(list.slice(-30)));
        } catch {
            // ignore
        }
    }

    function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function isChatInView() {
        if (!chatSection) return true;
        const rect = chatSection.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
    }

    function updateTitleAndBadge() {
        if (badgeEl) {
            badgeEl.textContent = String(unreadCount);
            badgeEl.classList.toggle("hidden", unreadCount <= 0);
        }
        document.title = unreadCount > 0 ? `(${unreadCount}) ${BASE_TITLE}` : BASE_TITLE;
    }

    function clearUnread() {
        unreadCount = 0;
        updateTitleAndBadge();
    }

    function playChime() {
        if (!alertsEnabled) return;
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            if (!audioCtx) audioCtx = new Ctx();
            if (audioCtx.state === "suspended") audioCtx.resume();

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(740, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(980, audioCtx.currentTime + 0.12);

            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.24);
        } catch {
            // ignore audio errors
        }
    }

    function showToast(text) {
        if (!toastEl || !alertsEnabled) return;
        toastEl.innerHTML = `<span>🔔 New message: ${esc(text)}</span>`;
        toastEl.classList.remove("hidden");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.add("hidden");
        }, 4000);
    }

    function notifyIncoming(who, previewText) {
        playChime();

        if (document.hidden || !isChatInView()) {
            unreadCount += 1;
            updateTitleAndBadge();
        }

        showToast(`${who}: ${previewText}`);

        if (alertsEnabled && document.hidden && "Notification" in window && Notification.permission === "granted") {
            const n = new Notification(`NutriBloom — ${who}`, { body: previewText });
            n.onclick = () => {
                window.focus();
                chatSection?.scrollIntoView({ behavior: "smooth" });
                clearUnread();
                n.close();
            };
        }
    }

    function speak(text) {
        if (!("speechSynthesis" in window)) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-IN";
        window.speechSynthesis.speak(u);
    }

    function replyFor(text) {
        const t = text.toLowerCase();
        if (t.includes("pre") || t.includes("before")) return "Before workout: banana, oats, or 1–2 idlis 30–60 mins earlier.";
        if (t.includes("post") || t.includes("after")) return "After workout: boiled eggs, paneer, curd, dal, or grilled chicken + carbs.";
        if (t.includes("protein")) return "Spread protein across breakfast, lunch, snacks, and dinner.";
        if (t.includes("package") || t.includes("price") || t.includes("cost")) {
            return "Packages: Basic (₹299–₹399), Advanced (₹599–₹799), Complete Nutrition Care (₹999–₹1,499).";
        }
        return "Got it! Log your portion in Meal Tracker so we can check totals.";
    }

    function render(highlightLastIncoming) {
        const msgs = loadMsgs();
        if (!msgs.length) {
            messagesEl.innerHTML = `<div class="meal-entry"><div><h4>Nutritionist</h4><p>${esc(lastReply)}</p></div></div>`;
            return;
        }
        messagesEl.innerHTML = msgs
            .map((m, idx) => {
                const isIncoming = m.who !== "You" && m.who !== "You (Voice Note)";
                const pulseClass = highlightLastIncoming && idx === msgs.length - 1 && isIncoming ? " new-msg" : "";
                const body = m.audioUrl
                    ? `<audio class="chat-audio" controls src="${m.audioUrl}"></audio>`
                    : `<p>${esc(m.text || "")}</p>`;
                return `<div class="meal-entry${pulseClass}"><div><h4>${esc(m.who)}</h4>${body}</div></div>`;
            })
            .join("");
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function pushMsg(who, text, audioUrl, isIncoming) {
        const list = loadMsgs();
        list.push({ who, text, audioUrl });
        saveMsgs(list);
        render(Boolean(isIncoming));
        if (isIncoming) {
            notifyIncoming(who, text || "Voice note");
        }
    }

    function sendText(text) {
        const clean = text.trim();
        if (!clean) return;
        pushMsg("You", clean, "", false);
        setTimeout(() => {
            const r = replyFor(clean);
            lastReply = r;
            pushMsg("Nutritionist", r, "", true);
            if (callActive) speak(r);
        }, 350);
    }

    notifyBtn?.addEventListener("click", async () => {
        alertsEnabled = !alertsEnabled;
        notifyBtn.setAttribute("aria-pressed", String(alertsEnabled));
        notifyBtn.textContent = alertsEnabled ? "🔔 Alerts On" : "🔕 Alerts Off";

        if (alertsEnabled && "Notification" in window && Notification.permission === "default") {
            try {
                await Notification.requestPermission();
            } catch {
                // ignore
            }
        }
        if (!alertsEnabled) {
            toastEl?.classList.add("hidden");
            clearUnread();
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden && isChatInView()) clearUnread();
    });
    window.addEventListener("scroll", () => {
        if (isChatInView()) clearUnread();
    }, { passive: true });
    messagesEl.addEventListener("pointerdown", clearUnread);

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

    function startSR(continuous) {
        if (!SR) {
            if (statusEl) statusEl.textContent = "Speech recognition not supported here. Use Voice Note.";
            return;
        }
        if (listening) return;
        recognition = new SR();
        recognition.lang = "en-IN";
        recognition.continuous = continuous;
        recognition.interimResults = false;

        recognition.onstart = () => {
            listening = true;
            if (statusEl) statusEl.textContent = "Listening... speak now.";
        };
        recognition.onresult = (e) => {
            const txt = e.results[e.results.length - 1]?.[0]?.transcript?.trim() || "";
            if (!txt) return;
            if (callActive) sendText(txt);
            else {
                input.value = txt;
                input.focus();
            }
        };
        recognition.onerror = () => {
            if (statusEl) statusEl.textContent = "Mic permission denied or unavailable.";
        };
        recognition.onend = () => {
            listening = false;
            if (callActive) {
                try { recognition.start(); } catch { /* ignore */ }
            } else if (statusEl) {
                statusEl.textContent = "Voice ready.";
            }
        };
        recognition.start();
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        sendText(input.value);
        input.value = "";
    });

    micBtn?.addEventListener("click", () => {
        if (listening && recognition) recognition.stop();
        else startSR(false);
    });

    voiceCallBtn?.addEventListener("click", () => {
        callActive = !callActive;
        if (voiceCallBtn) voiceCallBtn.textContent = callActive ? "🛑 End Voice Chat" : "🎙️ Start Voice Chat";
        if (statusEl) statusEl.textContent = callActive ? "Voice chat active." : "Voice chat ended.";
        if (callActive) startSR(true);
        else if (recognition && listening) recognition.stop();
    });

    recordBtn?.addEventListener("click", async () => {
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
            if (statusEl) statusEl.textContent = "Voice note recording not supported here.";
            return;
        }
        if (!recording) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                chunks = [];
                recorder = new MediaRecorder(stream);
                recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
                recorder.onstop = () => {
                    stream.getTracks().forEach((t) => t.stop());
                    const blob = new Blob(chunks, { type: "audio/webm" });
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        pushMsg("You (Voice Note)", "", String(reader.result || ""), false);
                        const r = "Voice note received!";
                        lastReply = r;
                        pushMsg("Nutritionist", r, "", true);
                    };
                    reader.readAsDataURL(blob);
                };
                recorder.start();
                recording = true;
                if (recordBtn) recordBtn.textContent = "⏹️ Stop Note";
                if (statusEl) statusEl.textContent = "Recording voice note...";
            } catch {
                if (statusEl) statusEl.textContent = "Mic permission denied.";
            }
        } else {
            recorder?.stop();
            recording = false;
            if (recordBtn) recordBtn.textContent = "⏺️ Voice Note";
            if (statusEl) statusEl.textContent = "Voice note sent.";
        }
    });

    speakLastBtn?.addEventListener("click", () => speak(lastReply));

    clearBtn?.addEventListener("click", () => {
        localStorage.removeItem(CHAT_KEY);
        clearUnread();
        render(false);
    });

    render(false);
    updateTitleAndBadge();
})();

const selectedPlanSelect = document.getElementById("selectedPlan");
const contactFormEl = document.getElementById("contactForm");
let contactHighlightTimer = null;

document.querySelectorAll(".select-package").forEach((btn) => {
    btn.addEventListener("click", () => {
        const plan = btn.dataset.plan || "";
        if (selectedPlanSelect && plan) {
            selectedPlanSelect.value = plan;
        }
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        document.getElementById("name")?.focus({ preventScroll: true });

        if (contactFormEl) {
            contactFormEl.classList.add("highlighted");
            clearTimeout(contactHighlightTimer);
            contactHighlightTimer = setTimeout(() => {
                contactFormEl.classList.remove("highlighted");
            }, 1800);
        }
    });
});

contactFormEl?.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";
    const formMessage = document.getElementById("formMessage");

    if (!formMessage) return;

    if (!name || !email || !message) {
        formMessage.textContent = "Please complete all fields.";
        return;
    }

    const planText = selectedPlanSelect?.value ? ` for ${selectedPlanSelect.value}` : "";
    formMessage.textContent = `Thank you, ${name}! Your inquiry${planText} has been entered.`;
    contactFormEl.reset();
});
