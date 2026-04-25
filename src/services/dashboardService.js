export const dashboardService = {
  async getDashboardStats() {
    const userStr = localStorage.getItem('current_user');
    if (!userStr) throw new Error("Unauthorized");
    const user = JSON.parse(userStr);

    if (user.nutritionPlan) {
      const needs = user.nutritionPlan.nutrition_needs;
      const targetCalories = needs ? needs.daily_calories : 2000;
      
      return {
        dailyCalories: targetCalories,
        dailyProtein: needs ? needs.protein_g : 150,
        dailyCarbs: needs ? needs.carb_g : 200,
        dailyFat: needs ? needs.fat_g : 60,
        
        breakfast: {
          label: 'Breakfast Breakdown',
          icon: 'wb_twilight',
          currentIndex: 0,
          options: user.nutritionPlan.breakfast_options ? user.nutritionPlan.breakfast_options.map(o => ({
            name: o.meal,
            calories: o.nutrition.calories,
            protein: o.nutrition.protein,
            carbs: o.nutrition.carbs,
            fat: o.nutrition.fats
          })) : [{ name: 'Oatmeal & Eggs', calories: 400, protein: 30, carbs: 40, fat: 12 }]
        },
        lunch: {
          label: 'Midday Fuel',
          icon: 'light_mode',
          currentIndex: 0,
          options: user.nutritionPlan.lunch_options ? user.nutritionPlan.lunch_options.map(o => ({
            name: o.meal,
            calories: o.nutrition.calories,
            protein: o.nutrition.protein,
            carbs: o.nutrition.carbs,
            fat: o.nutrition.fats
          })) : [{ name: 'Chicken Salad', calories: 500, protein: 45, carbs: 30, fat: 15 }]
        },
        dinner: {
          label: 'Evening Recovery',
          icon: 'dark_mode',
          currentIndex: 0,
          options: user.nutritionPlan.dinner_options ? user.nutritionPlan.dinner_options.map(o => ({
            name: o.meal,
            calories: o.nutrition.calories,
            protein: o.nutrition.protein,
            carbs: o.nutrition.carbs,
            fat: o.nutrition.fats
          })) : [{ name: 'Salmon & Quinoa', calories: 600, protein: 40, carbs: 50, fat: 20 }]
        },
        snack: {
          label: 'Quick Energy',
          icon: 'cookie',
          currentIndex: 0,
          options: user.nutritionPlan.snack_options ? user.nutritionPlan.snack_options.map(o => ({
            name: o.meal,
            calories: o.nutrition.calories,
            protein: o.nutrition.protein,
            carbs: o.nutrition.carbs,
            fat: o.nutrition.fats
          })) : [{ name: 'Greek Yogurt', calories: 200, protein: 20, carbs: 15, fat: 5 }]
        }
      };
    }

    // Default mock data if no plan is found
    return {
        dailyCalories: 2200,
        dailyProtein: 160,
        dailyCarbs: 220,
        dailyFat: 70,
        
        breakfast: {
          label: 'Breakfast Breakdown',
          icon: 'wb_twilight',
          currentIndex: 0,
          options: [{ name: 'Oatmeal & Eggs', calories: 400, protein: 30, carbs: 40, fat: 12 }]
        },
        lunch: {
          label: 'Midday Fuel',
          icon: 'light_mode',
          currentIndex: 0,
          options: [{ name: 'Chicken Salad', calories: 500, protein: 45, carbs: 30, fat: 15 }]
        },
        dinner: {
          label: 'Evening Recovery',
          icon: 'dark_mode',
          currentIndex: 0,
          options: [{ name: 'Salmon & Quinoa', calories: 600, protein: 40, carbs: 50, fat: 20 }]
        },
        snack: {
          label: 'Quick Energy',
          icon: 'cookie',
          currentIndex: 0,
          options: [{ name: 'Greek Yogurt', calories: 200, protein: 20, carbs: 15, fat: 5 }]
        }
      };
  },

  async launchAiCamera(exerciseName) {
    return { success: true, message: "Camera launched" };
  },

  async swapMeal(category) {
    return `Alternative ${category} selected`;
  },

  async savePlan() {
    return { success: true };
  }
};
