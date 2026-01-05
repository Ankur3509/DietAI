/**
 * Diet Engine - Deterministic logic for diet planning
 */

export const ACTIVITY_LEVELS = {
  sedentary: 1.2,
  lightly_active: 1.375,
  moderately_active: 1.55,
  very_active: 1.725,
  extra_active: 1.9,
};

export const GOALS = {
  fat_loss: -500,
  muscle_gain: 300,
  maintenance: 0,
};

export const FOOD_DATABASE = {
  proteins: [
    { name: 'Chicken Breast', calories: 165, protein: 31, fat: 3.6, carbs: 0, type: 'non-veg', unit: '100g' },
    { name: 'Eggs', calories: 155, protein: 13, fat: 11, carbs: 1.1, type: 'non-veg', unit: '2 large' },
    { name: 'Paneer (Cottage Cheese)', calories: 265, protein: 18, fat: 20, carbs: 1.2, type: 'veg', unit: '100g' },
    { name: 'Yellow Dal (Cooked)', calories: 116, protein: 9, fat: 0.4, carbs: 20, type: 'veg', unit: '1 bowl' },
    { name: 'Tofu', calories: 76, protein: 8, fat: 4.8, carbs: 1.9, type: 'vegan', unit: '100g' },
    { name: 'Chickpeas (Cooked)', calories: 164, protein: 8.9, fat: 2.6, carbs: 27, type: 'vegan', unit: '1 bowl' },
    { name: 'Greek Yogurt', calories: 59, protein: 10, fat: 0.4, carbs: 3.6, type: 'veg', unit: '100g' },
    { name: 'Grilled Salmon', calories: 208, protein: 20, fat: 13, carbs: 0, type: 'non-veg', unit: '100g' },
    { name: 'Tempeh', calories: 192, protein: 19, fat: 11, carbs: 9, type: 'vegan', unit: '100g' },
  ],
  carbs: [
    { name: 'Brown Rice (Cooked)', calories: 111, protein: 2.6, fat: 0.9, carbs: 23, type: 'vegan', unit: '100g' },
    { name: 'Oats (Cooked)', calories: 71, protein: 2.5, fat: 1.5, carbs: 12, type: 'vegan', unit: '100g' },
    { name: 'Quinoa (Cooked)', calories: 120, protein: 4.4, fat: 1.9, carbs: 21, type: 'vegan', unit: '100g' },
    { name: 'Sweet Potato (Baked)', calories: 90, protein: 2, fat: 0.1, carbs: 20, type: 'vegan', unit: '1 medium' },
    { name: 'Whole Wheat Roti', calories: 120, protein: 3, fat: 3.7, carbs: 18, type: 'vegan', unit: '1 pc' },
    { name: 'Multigrain Bread', calories: 69, protein: 3.5, fat: 1.1, carbs: 11, type: 'vegan', unit: '1 slice' },
  ],
  fats: [
    { name: 'Almonds', calories: 164, protein: 6, fat: 14, carbs: 6, type: 'vegan', unit: '1 oz (23 kernels)' },
    { name: 'Avocado', calories: 160, protein: 2, fat: 15, carbs: 9, type: 'vegan', unit: '1/2 fruit' },
    { name: 'Olive Oil', calories: 119, protein: 0, fat: 13.5, carbs: 0, type: 'vegan', unit: '1 tbsp' },
    { name: 'Walnuts', calories: 185, protein: 4, fat: 18, carbs: 3.9, type: 'vegan', unit: '1 oz' },
    { name: 'Peanut Butter', calories: 188, protein: 8, fat: 16, carbs: 6, type: 'vegan', unit: '2 tbsp' },
  ],
  vegetables: [
    { name: 'Broccoli (Steamed)', calories: 55, protein: 3.7, fat: 0.6, carbs: 11, type: 'vegan', unit: '1 cup' },
    { name: 'Spinach', calories: 23, protein: 2.9, fat: 0.4, carbs: 3.6, type: 'vegan', unit: '1 cup' },
    { name: 'Mixed Salad Greens', calories: 17, protein: 1.6, fat: 0.2, carbs: 3.3, type: 'vegan', unit: '1.5 cups' },
    { name: 'Cucumber', calories: 15, protein: 0.7, fat: 0.1, carbs: 3.6, type: 'vegan', unit: '1 cup' },
    { name: 'Stir-fried Veggies', calories: 80, protein: 2, fat: 4, carbs: 8, type: 'vegan', unit: '1 cup' },
  ]
};

export const calculateBMR = (data) => {
  const weight = parseFloat(data.weight);
  const height = parseFloat(data.height);
  const age = parseFloat(data.age);
  const gender = data.gender;

  if (isNaN(weight) || isNaN(height) || isNaN(age)) return 0;

  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
};

export const calculateTDEE = (bmr, activityLevel) => {
  return bmr * (ACTIVITY_LEVELS[activityLevel] || 1.2);
};

export const generatePlan = (userData) => {
  const bmr = calculateBMR(userData);
  const tdee = calculateTDEE(bmr, userData.activityLevel);
  const goalAdjustment = GOALS[userData.goal] || 0;
  const targetCalories = Math.max(1200, tdee + goalAdjustment); // Min 1200 kcal for safety

  // Macros: Protein 2g/kg, Fat 25%, Carbs rest
  const weight = parseFloat(userData.weight);
  const proteinGrams = weight * 2;
  const fatCalories = targetCalories * 0.25;
  const fatGrams = fatCalories / 9;
  const proteinCalories = proteinGrams * 4;
  const carbCalories = targetCalories - proteinCalories - fatCalories;
  const carbGrams = carbCalories / 4;

  const macros = {
    calories: Math.round(targetCalories),
    protein: Math.round(proteinGrams),
    fat: Math.round(fatGrams),
    carbs: Math.round(carbGrams),
  };

  // Filter food database based on diet type
  const filterFood = (list) => list.filter(item => {
    if (userData.dietType === 'vegan') return item.type === 'vegan';
    if (userData.dietType === 'vegetarian') return item.type === 'veg' || item.type === 'vegan';
    return true; // non-veg includes everything
  });

  const availableProteins = filterFood(FOOD_DATABASE.proteins);
  const availableCarbs = filterFood(FOOD_DATABASE.carbs);
  const availableFats = filterFood(FOOD_DATABASE.fats);
  const availableVeg = filterFood(FOOD_DATABASE.vegetables);

  // Generate 7 days of meals
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTimes = {
    3: ['08:00 AM', '01:00 PM', '08:00 PM'],
    4: ['08:00 AM', '11:00 AM', '01:00 PM', '08:00 PM'],
    5: ['08:00 AM', '11:00 AM', '01:00 PM', '05:00 PM', '08:00 PM'],
    6: ['08:00 AM', '10:30 AM', '01:00 PM', '04:00 PM', '07:00 PM', '09:30 PM'],
  };

  const weeklyPlan = days.map(day => {
    const mealCount = parseInt(userData.mealsPerDay) || 3;
    const times = mealTimes[mealCount] || mealTimes[3];
    const meals = [];
    const dailyStats = { calories: 0, protein: 0, carb: 0, fat: 0 };

    for (let i = 0; i < mealCount; i++) {
      let p, c, f, v;

      // Breakfast logic
      if (i === 0) {
        p = availableProteins.find(x => x.name.includes('Eggs') || x.name.includes('Yogurt') || x.name.includes('Paneer') || x.name.includes('Tofu')) || availableProteins[0];
        c = availableCarbs.find(x => x.name.includes('Oats') || x.name.includes('Bread')) || availableCarbs[0];
        v = availableVeg[Math.floor(Math.random() * availableVeg.length)];
        f = availableFats[Math.floor(Math.random() * availableFats.length)];
      }
      // Lunch/Dinner logic
      else if (i === 1 || i === mealCount - 1) {
        p = availableProteins[Math.floor(Math.random() * availableProteins.length)];
        c = availableCarbs.find(x => !x.name.includes('Oats')) || availableCarbs[1];
        v = availableVeg[Math.floor(Math.random() * availableVeg.length)];
        f = availableFats[Math.floor(Math.random() * availableFats.length)];
      }
      // Snacks logic
      else {
        p = availableProteins.filter(x => x.calories < 150)[0] || availableProteins[0];
        c = null;
        v = availableVeg[Math.floor(Math.random() * availableVeg.length)];
        f = availableFats[Math.floor(Math.random() * availableFats.length)];
      }

      const mealItems = [];
      if (p) mealItems.push({ ...p, qty: 1 });
      if (c && (i === 0 || i === 1 || i === mealCount - 1)) mealItems.push({ ...c, qty: 1 });
      if (v) mealItems.push({ ...v, qty: 1 });
      // Add fat source only if calories allow or sparingly
      if (f && Math.random() > 0.5) mealItems.push({ ...f, qty: 0.5 });

      // Calculate Meal Totals
      const mealCal = mealItems.reduce((acc, item) => acc + (item.calories * item.qty), 0);
      const mealPro = mealItems.reduce((acc, item) => acc + (item.protein * item.qty), 0);
      const mealCarb = mealItems.reduce((acc, item) => acc + (item.carbs * item.qty), 0);
      const mealFat = mealItems.reduce((acc, item) => acc + (item.fat * item.qty), 0);

      dailyStats.calories += mealCal;
      dailyStats.protein += mealPro;
      dailyStats.carb += mealCarb;
      dailyStats.fat += mealFat;

      meals.push({
        name: i === 0 ? 'Breakfast' : i === 1 ? 'Lunch' : i === (mealCount - 1) ? 'Dinner' : `Snack`,
        time: times[i],
        items: mealItems.map(item => ({
          name: item.name,
          quantity: item.unit,
          // If we scaled qty, we should scale unit text, but for MVP we keep unit static 
          // or meaningful description like '1 bowl'
          calories: Math.round(item.calories * item.qty),
          protein: item.protein * item.qty,
          carbs: item.carbs * item.qty,
          fat: item.fat * item.qty
        })),
        totalCalories: Math.round(mealCal),
        totalMacros: { p: Math.round(mealPro), c: Math.round(mealCarb), f: Math.round(mealFat) }
      });
    }

    return { day, meals, stats: dailyStats };
  });

  // Precautions based on conditions
  const precautions = [];
  if (userData.conditions.includes('diabetes')) precautions.push('Avoid high glycemic index fruits and refined sugars.');
  if (userData.conditions.includes('bp')) precautions.push('Limit sodium intake and processed foods.');
  if (userData.conditions.includes('thyroid')) precautions.push('Consult a specialist regarding goitrogenic foods like raw cruciferous vegetables.');

  return {
    macros,
    weeklyPlan,
    precautions,
    generatedAt: new Date().toISOString()
  };
};
