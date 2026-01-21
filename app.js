// Smart AI-Powered Indian Food Tracker
class SmartIndianFoodTracker {
    constructor() {
        this.currentUser = null;
        this.currentScreen = 'dashboard';
        this.currentMeal = 'breakfast';
        this.currentQuantity = 1;
        this.selectedFood = null;
        this.dailyData = {
            breakfast: [],
            lunch: [],
            dinner: [],
            snacks: []
        };
        this.targetCalories = 2000;
        this.isDarkMode = false;
        this.userHistory = [];
        this.eatingPatterns = {};
        this.aiLearningProgress = {
            patternRecognition: 75,
            preferenceLearning: 60,
            habitAnalysis: 40
        };
        this.streakCount = 1;
        
        // Enhanced food database with AI scoring
        this.foodDatabase = {
            "breakfast": {
                "idli_2pieces": {
                    "calories_per_serving": 80, "protein": 4, "carbs": 16, "fat": 1, "fiber": 2,
                    "serving_size": "2 pieces", "region": "south", "health_score": 9,
                    "digestibility": "easy", "meal_timing": ["morning"], "season": "all"
                },
                "plain_dosa": {
                    "calories_per_serving": 168, "protein": 4, "carbs": 25, "fat": 6, "fiber": 1,
                    "serving_size": "1 medium", "region": "south", "health_score": 8,
                    "digestibility": "easy", "meal_timing": ["morning"], "season": "all"
                },
                "masala_dosa": {
                    "calories_per_serving": 250, "protein": 6, "carbs": 35, "fat": 10, "fiber": 2,
                    "serving_size": "1 large", "region": "south", "health_score": 7,
                    "digestibility": "medium", "meal_timing": ["morning"], "season": "all"
                },
                "aloo_paratha": {
                    "calories_per_serving": 300, "protein": 8, "carbs": 45, "fat": 12, "fiber": 4,
                    "serving_size": "1 medium", "region": "north", "health_score": 6,
                    "digestibility": "heavy", "meal_timing": ["morning"], "season": "winter"
                },
                "poha": {
                    "calories_per_serving": 250, "protein": 4, "carbs": 45, "fat": 6, "fiber": 3,
                    "serving_size": "1 bowl", "region": "west", "health_score": 8,
                    "digestibility": "easy", "meal_timing": ["morning"], "season": "all"
                },
                "besan_chilla": {
                    "calories_per_serving": 236, "protein": 12, "carbs": 28, "fat": 8, "fiber": 5,
                    "serving_size": "1 large", "region": "north", "health_score": 9,
                    "digestibility": "easy", "meal_timing": ["morning", "evening"], "season": "all"
                },
                "upma": {
                    "calories_per_serving": 209, "protein": 4, "carbs": 35, "fat": 6, "fiber": 3,
                    "serving_size": "1 bowl", "region": "south", "health_score": 7,
                    "digestibility": "easy", "meal_timing": ["morning"], "season": "all"
                },
                "oats_upma": {
                    "calories_per_serving": 180, "protein": 6, "carbs": 30, "fat": 4, "fiber": 4,
                    "serving_size": "1 bowl", "region": "modern", "health_score": 9,
                    "digestibility": "easy", "meal_timing": ["morning"], "season": "all"
                },
                "sprouts_salad": {
                    "calories_per_serving": 120, "protein": 8, "carbs": 20, "fat": 2, "fiber": 6,
                    "serving_size": "1 bowl", "region": "all", "health_score": 10,
                    "digestibility": "easy", "meal_timing": ["morning", "evening"], "season": "all"
                }
            },
            "lunch_dinner": {
                "brown_rice_cooked": {
                    "calories_per_serving": 216, "protein": 5, "carbs": 45, "fat": 1.8, "fiber": 3.5,
                    "serving_size": "1 cup", "region": "all", "health_score": 8,
                    "digestibility": "easy", "meal_timing": ["afternoon", "evening"], "season": "all"
                },
                "white_rice_cooked": {
                    "calories_per_serving": 206, "protein": 4.3, "carbs": 45, "fat": 0.6, "fiber": 0.6,
                    "serving_size": "1 cup", "region": "all", "health_score": 6,
                    "digestibility": "easy", "meal_timing": ["afternoon", "evening"], "season": "all"
                },
                "chapati_roti": {
                    "calories_per_serving": 80, "protein": 3, "carbs": 15, "fat": 1, "fiber": 2,
                    "serving_size": "1 medium", "region": "north", "health_score": 8,
                    "digestibility": "easy", "meal_timing": ["afternoon", "evening"], "season": "all"
                },
                "moong_dal": {
                    "calories_per_serving": 104, "protein": 7, "carbs": 19, "fat": 0.4, "fiber": 8,
                    "serving_size": "1 bowl", "region": "all", "health_score": 9,
                    "digestibility": "easy", "meal_timing": ["afternoon", "evening"], "season": "all"
                },
                "rajma": {
                    "calories_per_serving": 300, "protein": 15, "carbs": 45, "fat": 8, "fiber": 12,
                    "serving_size": "1 bowl", "region": "north", "health_score": 8,
                    "digestibility": "medium", "meal_timing": ["afternoon"], "season": "winter"
                },
                "palak_paneer": {
                    "calories_per_serving": 280, "protein": 12, "carbs": 10, "fat": 22, "fiber": 4,
                    "serving_size": "1 bowl", "region": "north", "health_score": 7,
                    "digestibility": "medium", "meal_timing": ["afternoon", "evening"], "season": "winter"
                },
                "chicken_curry": {
                    "calories_per_serving": 250, "protein": 25, "carbs": 8, "fat": 14, "fiber": 2,
                    "serving_size": "1 bowl", "region": "all", "health_score": 7,
                    "digestibility": "medium", "meal_timing": ["afternoon"], "season": "all"
                },
                "mixed_veg_sabzi": {
                    "calories_per_serving": 140, "protein": 4, "carbs": 18, "fat": 6, "fiber": 5,
                    "serving_size": "1 bowl", "region": "all", "health_score": 8,
                    "digestibility": "easy", "meal_timing": ["afternoon", "evening"], "season": "all"
                },
                "dal_tadka": {
                    "calories_per_serving": 196, "protein": 9, "carbs": 25, "fat": 8, "fiber": 7,
                    "serving_size": "1 bowl", "region": "all", "health_score": 8,
                    "digestibility": "easy", "meal_timing": ["afternoon", "evening"], "season": "all"
                }
            },
            "snacks": {
                "dhokla_4pieces": {
                    "calories_per_serving": 143, "protein": 5, "carbs": 25, "fat": 3, "fiber": 2,
                    "serving_size": "4 pieces", "region": "west", "health_score": 8,
                    "digestibility": "easy", "meal_timing": ["evening"], "season": "all"
                },
                "samosa_1piece": {
                    "calories_per_serving": 150, "protein": 3, "carbs": 18, "fat": 7, "fiber": 2,
                    "serving_size": "1 piece", "region": "north", "health_score": 4,
                    "digestibility": "heavy", "meal_timing": ["evening"], "season": "winter"
                },
                "bhel_puri": {
                    "calories_per_serving": 150, "protein": 4, "carbs": 25, "fat": 4, "fiber": 2,
                    "serving_size": "1 serving", "region": "west", "health_score": 6,
                    "digestibility": "medium", "meal_timing": ["evening"], "season": "all"
                },
                "pani_puri_6pieces": {
                    "calories_per_serving": 120, "protein": 3, "carbs": 22, "fat": 2, "fiber": 2,
                    "serving_size": "6 pieces", "region": "all", "health_score": 5,
                    "digestibility": "medium", "meal_timing": ["evening"], "season": "summer"
                }
            }
        };

        // Enhanced AI recommendations based on user data
        this.aiRecommendations = {
            "frequent_combinations": [
                {"foods": ["chapati_roti", "dal_tadka", "mixed_veg_sabzi"], "meal": "lunch_dinner", "confidence": 0.9},
                {"foods": ["brown_rice_cooked", "moong_dal", "mixed_veg_sabzi"], "meal": "lunch_dinner", "confidence": 0.8},
                {"foods": ["idli_2pieces", "sambar"], "meal": "breakfast", "confidence": 0.9},
                {"foods": ["plain_dosa", "chutney"], "meal": "breakfast", "confidence": 0.8},
                {"foods": ["poha", "masala_chai"], "meal": "breakfast", "confidence": 0.7}
            ],
            "goal_based": {
                "weight_loss": {
                    "high_priority": ["sprouts_salad", "moong_dal", "mixed_veg_sabzi", "oats_upma"],
                    "avoid": ["samosa_1piece", "aloo_paratha"]
                },
                "muscle_gain": {
                    "high_priority": ["besan_chilla", "rajma", "palak_paneer", "chicken_curry"],
                    "moderate": ["dal_tadka", "brown_rice_cooked"]
                },
                "balanced_diet": {
                    "high_priority": ["chapati_roti", "dal_tadka", "mixed_veg_sabzi", "brown_rice_cooked"],
                    "moderate": ["plain_dosa", "moong_dal", "dhokla_4pieces"]
                }
            }
        };

        this.nutritionTips = [
            "🧠 Based on your patterns, you prefer lighter breakfasts. Try adding protein with sprouts or chilla.",
            "💪 Your muscle gain goal suggests increasing dal and paneer portions for better protein intake.",
            "🌱 You're doing great with fiber! Continue including mixed vegetables and dal in your meals.",
            "⏰ I notice you eat dinner late. Consider lighter options like dal or sabzi for better digestion.",
            "🎯 Your calorie distribution looks good, but try balancing carbs with more protein sources.",
            "🥗 Add more colorful vegetables to increase antioxidants and micronutrients in your diet.",
            "💧 Staying hydrated enhances nutrient absorption - aim for 8-10 glasses of water daily.",
            "🔄 Variety is key! I'll suggest different regional cuisines to keep your meals interesting."
        ];

        this.init();
    }

    init() {
        this.showSplashScreen();
        this.setupEventListeners();
        this.updateGreeting();
        this.loadUserData();
    }

    showSplashScreen() {
        setTimeout(() => {
            document.getElementById('splash-screen').classList.remove('active');
            document.getElementById('onboarding-screen').classList.add('active');
        }, 3000);
    }

    setupEventListeners() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupFormListeners();
            });
        } else {
            this.setupFormListeners();
        }
    }

    setupFormListeners() {
        // Enhanced onboarding form
        const form = document.getElementById('user-profile-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleOnboardingSubmit();
            });
        }

        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const screen = e.currentTarget.getAttribute('data-screen');
                this.switchScreen(screen);
            });
        });

        // Meal cards
        document.querySelectorAll('.meal-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const meal = e.currentTarget.getAttribute('data-meal');
                this.currentMeal = meal;
                this.switchScreen('meals');
                this.switchMealTab(meal);
            });
        });

        // Meal tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const meal = e.currentTarget.getAttribute('data-meal');
                this.switchMealTab(meal);
            });
        });

        // Food search
        const searchInput = document.getElementById('food-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchFoods(e.target.value);
            });
        }

        // Enhanced filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.filterFoods(e.currentTarget.getAttribute('data-filter'));
            });
        });

        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Modal controls
        this.setupModalListeners();

        // Profile actions
        const editProfileBtn = document.getElementById('edit-profile-btn');
        if (editProfileBtn) {
            editProfileBtn.addEventListener('click', () => {
                this.editProfile();
            });
        }

        const resetDayBtn = document.getElementById('reset-day-btn');
        if (resetDayBtn) {
            resetDayBtn.addEventListener('click', () => {
                this.resetDayData();
            });
        }

        const exportDataBtn = document.getElementById('export-data-btn');
        if (exportDataBtn) {
            exportDataBtn.addEventListener('click', () => {
                this.exportData();
            });
        }

        // FAB
        const fab = document.getElementById('fab');
        if (fab) {
            fab.addEventListener('click', () => {
                this.switchScreen('meals');
            });
        }
    }

    setupModalListeners() {
        const closeModal = document.getElementById('close-modal');
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.closeModal();
            });
        }

        const increaseQty = document.getElementById('increase-qty');
        if (increaseQty) {
            increaseQty.addEventListener('click', () => {
                this.changeQuantity(1);
            });
        }

        const decreaseQty = document.getElementById('decrease-qty');
        if (decreaseQty) {
            decreaseQty.addEventListener('click', () => {
                this.changeQuantity(-1);
            });
        }

        const addToMeal = document.getElementById('add-to-meal');
        if (addToMeal) {
            addToMeal.addEventListener('click', () => {
                this.addFoodToMeal();
            });
        }

        const modal = document.getElementById('food-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === e.currentTarget) {
                    this.closeModal();
                }
            });
        }
    }

    handleOnboardingSubmit() {
        this.showLoading();
        
        const formData = {
            age: parseInt(document.getElementById('age').value),
            gender: document.getElementById('gender').value,
            weight: parseFloat(document.getElementById('weight').value),
            activityLevel: document.getElementById('activity-level').value,
            goal: document.getElementById('goal').value,
            cuisinePreference: document.getElementById('cuisine-preference').value,
            vegetarian: document.getElementById('vegetarian').checked,
            breakfastSkipper: document.getElementById('breakfast-skipper').checked,
            lateEater: document.getElementById('late-eater').checked
        };

        // Validation
        if (!this.validateOnboardingData(formData)) {
            this.hideLoading();
            return;
        }

        // Simulate AI processing
        setTimeout(() => {
            this.currentUser = formData;
            this.targetCalories = this.calculateTargetCalories();
            this.updateUserProfile();

            // Hide onboarding and show app
            document.getElementById('onboarding-screen').classList.remove('active');
            document.getElementById('app-container').classList.add('active');
            
            this.hideLoading();
            this.updateDashboard();
            this.generateAIRecommendations();
            this.loadSuggestions();
            this.analyzeEatingPatterns();
        }, 2000);
    }

    validateOnboardingData(data) {
        if (!data.age || data.age < 16 || data.age > 100) {
            alert('Please enter a valid age (16-100)');
            return false;
        }
        if (!data.gender || !data.weight || !data.activityLevel || !data.goal || !data.cuisinePreference) {
            alert('Please fill in all required fields');
            return false;
        }
        return true;
    }

    calculateTargetCalories() {
        const { age, gender, activityLevel, goal } = this.currentUser;
        
        let baseCalories;
        if (gender === 'male') {
            baseCalories = age <= 30 ? 2400 : age <= 60 ? 2200 : 2000;
        } else {
            baseCalories = age <= 30 ? 1800 : age <= 60 ? 1600 : 1600;
        }

        // Activity multiplier
        const activityMultipliers = {
            'sedentary': 1.0,
            'moderately_active': 1.1,
            'active': 1.3
        };

        // Goal adjustment
        const goalAdjustments = {
            'weight_loss': 0.85,
            'muscle_gain': 1.15,
            'balanced_diet': 1.0
        };

        return Math.round(baseCalories * activityMultipliers[activityLevel] * goalAdjustments[goal]);
    }

    updateUserProfile() {
        if (!this.currentUser) return;

        const profileElements = {
            'profile-age': this.currentUser.age,
            'profile-gender': this.currentUser.gender.charAt(0).toUpperCase() + this.currentUser.gender.slice(1),
            'profile-activity': this.getActivityLabel(this.currentUser.activityLevel),
            'profile-goal': this.getGoalLabel(this.currentUser.goal),
            'profile-cuisine': this.getCuisineLabel(this.currentUser.cuisinePreference),
            'daily-goal': this.targetCalories,
            'current-weight': this.currentUser.weight,
            'streak-count': this.streakCount
        };

        Object.entries(profileElements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) element.textContent = value;
        });
    }

    getActivityLabel(activity) {
        const labels = {
            'sedentary': 'Sedentary',
            'moderately_active': 'Moderately Active',
            'active': 'Active'
        };
        return labels[activity];
    }

    getGoalLabel(goal) {
        const labels = {
            'weight_loss': 'Weight Loss',
            'muscle_gain': 'Muscle Gain',
            'balanced_diet': 'Balanced Diet'
        };
        return labels[goal];
    }

    getCuisineLabel(cuisine) {
        const labels = {
            'north': 'North Indian',
            'south': 'South Indian',
            'west': 'Western Indian',
            'east': 'Eastern Indian',
            'all': 'All Regional'
        };
        return labels[cuisine];
    }

    switchScreen(screenName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const navBtn = document.querySelector(`[data-screen="${screenName}"]`);
        if (navBtn) navBtn.classList.add('active');

        // Update screen content
        document.querySelectorAll('.screen-content').forEach(content => {
            content.classList.remove('active');
        });
        const screenContent = document.getElementById(`${screenName}-screen`);
        if (screenContent) screenContent.classList.add('active');

        // Update header title
        const titles = {
            'dashboard': 'Smart Dashboard',
            'meals': 'Smart Meals',
            'insights': 'AI Insights',
            'profile': 'Profile',
            'suggestions': 'AI Recommendations'
        };
        const screenTitle = document.getElementById('screen-title');
        if (screenTitle) screenTitle.textContent = titles[screenName];

        this.currentScreen = screenName;

        // Load screen-specific data
        if (screenName === 'meals') {
            this.loadFoodDatabase();
            this.updateMealCompletion();
            this.updatePairedSuggestions();
        } else if (screenName === 'suggestions') {
            this.loadSuggestions();
        } else if (screenName === 'insights') {
            this.loadInsights();
        } else if (screenName === 'dashboard') {
            this.generateAIRecommendations();
            this.loadQuickAddFoods();
        }
    }

    switchMealTab(mealType) {
        this.currentMeal = mealType;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeTab = document.querySelector(`[data-meal="${mealType}"]`);
        if (activeTab) activeTab.classList.add('active');

        // Update meal header
        const mealTitles = {
            'breakfast': 'Breakfast',
            'lunch': 'Lunch', 
            'dinner': 'Dinner',
            'snacks': 'Snacks'
        };
        const currentMealTitle = document.getElementById('current-meal-title');
        if (currentMealTitle) currentMealTitle.textContent = mealTitles[mealType];

        // Update meal calories
        const mealCalories = this.getMealCalories(mealType);
        const currentMealCalories = document.getElementById('current-meal-calories');
        if (currentMealCalories) currentMealCalories.textContent = `${mealCalories} calories`;

        // Load foods and AI suggestions
        this.loadFoodDatabase();
        this.updateMealItems();
        this.updateMealCompletion();
        this.updatePairedSuggestions();
    }

    loadFoodDatabase() {
        const container = document.getElementById('food-results');
        if (!container) return;
        
        container.innerHTML = '';

        let foods = [];
        
        if (this.currentMeal === 'breakfast') {
            foods = Object.entries(this.foodDatabase.breakfast);
        } else if (this.currentMeal === 'lunch' || this.currentMeal === 'dinner') {
            foods = Object.entries(this.foodDatabase.lunch_dinner);
        } else if (this.currentMeal === 'snacks') {
            foods = Object.entries(this.foodDatabase.snacks);
        }

        foods.forEach(([key, food]) => {
            const foodElement = this.createFoodElement(key, food);
            container.appendChild(foodElement);
        });
    }

    createFoodElement(key, food) {
        const div = document.createElement('div');
        div.className = 'food-item';
        div.setAttribute('data-food-key', key);
        
        // AI recommendation check
        const aiScore = this.calculateAIScore(key, food);
        if (aiScore >= 0.7) {
            div.classList.add('ai-recommended');
        }

        const displayName = key.replace(/_/g, ' ')
            .replace(/\b\w/g, l => l.toUpperCase())
            .replace(/(\d+)(pieces?|piece)/i, '$1 $2');

        div.innerHTML = `
            <div class="food-item-header">
                <div>
                    <div class="food-name">${displayName}</div>
                    <div class="food-serving">${food.serving_size}</div>
                </div>
                <div class="food-calories">${food.calories_per_serving} cal</div>
            </div>
            <div class="food-macros">
                <span>P: ${food.protein}g</span>
                <span>C: ${food.carbs}g</span>
                <span>F: ${food.fat}g</span>
                <span>Fiber: ${food.fiber}g</span>
            </div>
        `;

        div.addEventListener('click', () => {
            this.openFoodModal(key, food);
        });

        return div;
    }

    calculateAIScore(key, food) {
        if (!this.currentUser) return 0.5;

        let score = 0.5;

        // Goal-based scoring
        if (this.currentUser.goal === 'weight_loss') {
            if (food.calories_per_serving < 200) score += 0.2;
            if (food.fiber >= 3) score += 0.1;
        } else if (this.currentUser.goal === 'muscle_gain') {
            if (food.protein >= 8) score += 0.2;
            if (food.calories_per_serving >= 200) score += 0.1;
        }

        // Regional preference
        if (food.region === this.currentUser.cuisinePreference || food.region === 'all') {
            score += 0.1;
        }

        // Health score
        score += (food.health_score / 10) * 0.1;

        // Digestibility for late eaters
        if (this.currentUser.lateEater && food.digestibility === 'easy') {
            score += 0.1;
        }

        return Math.min(score, 1.0);
    }

    openFoodModal(key, food) {
        this.selectedFood = { key, ...food };
        this.currentQuantity = 1;

        const displayName = key.replace(/_/g, ' ')
            .replace(/\b\w/g, l => l.toUpperCase())
            .replace(/(\d+)(pieces?|piece)/i, '$1 $2');

        const aiScore = this.calculateAIScore(key, food);
        const confidencePercentage = Math.round(aiScore * 100);

        // Update modal content
        const modalElements = {
            'modal-food-name': displayName,
            'modal-calories': `${food.calories_per_serving} cal`,
            'modal-protein': `${food.protein}g`,
            'modal-carbs': `${food.carbs}g`,
            'modal-fat': `${food.fat}g`,
            'modal-fiber': `${food.fiber}g`,
            'modal-serving': food.serving_size,
            'quantity-display': '1'
        };

        Object.entries(modalElements).forEach(([id, content]) => {
            const element = document.getElementById(id);
            if (element) element.textContent = content;
        });

        // Update AI confidence
        const confidenceFill = document.querySelector('.confidence-fill');
        const confidenceText = document.querySelector('.confidence-text');
        if (confidenceFill) confidenceFill.style.width = `${confidencePercentage}%`;
        if (confidenceText) confidenceText.textContent = `${confidencePercentage}% match for your goals`;

        // Generate modal suggestions
        this.generateModalSuggestions(key, food);

        const modal = document.getElementById('food-modal');
        if (modal) modal.classList.remove('hidden');
    }

    generateModalSuggestions(key, food) {
        const container = document.getElementById('modal-suggestions');
        if (!container) return;

        const suggestions = this.getSmartSuggestions(key, food);
        
        if (suggestions.length > 0) {
            container.innerHTML = `
                <h5>💡 Smart Suggestions</h5>
                <div class="modal-suggestion-list">
                    ${suggestions.map(suggestion => 
                        `<div class="modal-suggestion-item">${suggestion}</div>`
                    ).join('')}
                </div>
            `;
        } else {
            container.innerHTML = '';
        }
    }

    getSmartSuggestions(key, food) {
        const suggestions = [];
        
        // Based on goal
        if (this.currentUser?.goal === 'weight_loss' && food.calories_per_serving > 200) {
            suggestions.push("🎯 Consider a smaller portion for your weight loss goal");
        }
        
        // Based on meal timing
        const hour = new Date().getHours();
        if (hour > 20 && food.digestibility === 'heavy') {
            suggestions.push("⏰ This might be heavy for late dinner - try something lighter");
        }

        // Pairing suggestions
        const pairings = this.getFoodPairings(key);
        if (pairings.length > 0) {
            suggestions.push(`🔗 Commonly paired with: ${pairings.join(', ')}`);
        }

        return suggestions;
    }

    getFoodPairings(foodKey) {
        const pairings = {
            'chapati_roti': ['dal_tadka', 'mixed_veg_sabzi'],
            'brown_rice_cooked': ['moong_dal', 'mixed_veg_sabzi'],
            'idli_2pieces': ['sambar', 'coconut chutney'],
            'plain_dosa': ['potato curry', 'chutney']
        };
        return pairings[foodKey] || [];
    }

    changeQuantity(change) {
        this.currentQuantity = Math.max(1, this.currentQuantity + change);
        const quantityDisplay = document.getElementById('quantity-display');
        if (quantityDisplay) quantityDisplay.textContent = this.currentQuantity;

        // Update nutrition info based on quantity
        if (this.selectedFood) {
            const elements = {
                'modal-calories': `${this.selectedFood.calories_per_serving * this.currentQuantity} cal`,
                'modal-protein': `${this.selectedFood.protein * this.currentQuantity}g`,
                'modal-carbs': `${this.selectedFood.carbs * this.currentQuantity}g`,
                'modal-fat': `${this.selectedFood.fat * this.currentQuantity}g`,
                'modal-fiber': `${this.selectedFood.fiber * this.currentQuantity}g`
            };

            Object.entries(elements).forEach(([id, content]) => {
                const element = document.getElementById(id);
                if (element) element.textContent = content;
            });
        }
    }

    addFoodToMeal() {
        if (!this.selectedFood) return;

        const foodItem = {
            key: this.selectedFood.key,
            name: this.selectedFood.key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            quantity: this.currentQuantity,
            calories: this.selectedFood.calories_per_serving * this.currentQuantity,
            protein: this.selectedFood.protein * this.currentQuantity,
            carbs: this.selectedFood.carbs * this.currentQuantity,
            fat: this.selectedFood.fat * this.currentQuantity,
            fiber: this.selectedFood.fiber * this.currentQuantity,
            serving_size: this.selectedFood.serving_size,
            timestamp: new Date()
        };

        this.dailyData[this.currentMeal].push(foodItem);
        this.userHistory.push({...foodItem, meal: this.currentMeal, date: new Date().toDateString()});
        
        this.updateMealItems();
        this.updateDashboard();
        this.updateMealCompletion();
        this.updatePairedSuggestions();
        this.analyzeEatingPatterns();
        this.closeModal();

        // Update AI learning progress
        this.updateAILearning();
    }

    updateAILearning() {
        // Simulate AI learning progress
        if (this.userHistory.length > 5) this.aiLearningProgress.patternRecognition = Math.min(85, this.aiLearningProgress.patternRecognition + 1);
        if (this.userHistory.length > 10) this.aiLearningProgress.preferenceLearning = Math.min(80, this.aiLearningProgress.preferenceLearning + 1);
        if (this.userHistory.length > 20) this.aiLearningProgress.habitAnalysis = Math.min(75, this.aiLearningProgress.habitAnalysis + 1);

        this.updateProfileProgress();
    }

    updateProfileProgress() {
        const progressItems = document.querySelectorAll('.progress-item .progress-fill');
        if (progressItems.length >= 3) {
            progressItems[0].style.width = `${this.aiLearningProgress.patternRecognition}%`;
            progressItems[1].style.width = `${this.aiLearningProgress.preferenceLearning}%`;
            progressItems[2].style.width = `${this.aiLearningProgress.habitAnalysis}%`;
        }

        const progressTexts = document.querySelectorAll('.progress-item span:last-child');
        if (progressTexts.length >= 3) {
            progressTexts[0].textContent = `${this.aiLearningProgress.patternRecognition}%`;
            progressTexts[1].textContent = `${this.aiLearningProgress.preferenceLearning}%`;
            progressTexts[2].textContent = `${this.aiLearningProgress.habitAnalysis}%`;
        }
    }

    removeFoodFromMeal(mealType, index) {
        this.dailyData[mealType].splice(index, 1);
        this.updateMealItems();
        this.updateDashboard();
        this.updateMealCompletion();
        this.updatePairedSuggestions();
    }

    updateMealItems() {
        const container = document.getElementById('added-foods');
        if (!container) return;
        
        const mealItems = this.dailyData[this.currentMeal];

        if (mealItems.length === 0) {
            container.innerHTML = '<p class="empty-state">No foods added yet</p>';
            return;
        }

        container.innerHTML = '';
        mealItems.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'added-food-item';
            div.innerHTML = `
                <div class="added-food-info">
                    <div class="added-food-name">${item.name} (${item.quantity}x)</div>
                    <div class="added-food-details">
                        ${Math.round(item.calories)} cal | P: ${Math.round(item.protein)}g | C: ${Math.round(item.carbs)}g | F: ${Math.round(item.fat)}g
                    </div>
                </div>
                <button class="remove-food-btn" onclick="app.removeFoodFromMeal('${this.currentMeal}', ${index})">Remove</button>
            `;
            container.appendChild(div);
        });
    }

    updateMealCompletion() {
        const container = document.getElementById('completion-suggestions');
        if (!container) return;

        const mealItems = this.dailyData[this.currentMeal];
        const currentCalories = this.getMealCalories(this.currentMeal);
        const targetMealCalories = this.targetCalories / 4; // Rough distribution

        if (mealItems.length === 0) {
            container.innerHTML = '<div class="completion-item">Start by adding a main dish for this meal</div>';
            return;
        }

        const suggestions = this.generateCompletionSuggestions(mealItems, currentCalories, targetMealCalories);
        container.innerHTML = suggestions.map(suggestion => 
            `<div class="completion-item">${suggestion}</div>`
        ).join('');
    }

    generateCompletionSuggestions(mealItems, currentCalories, targetCalories) {
        const suggestions = [];
        const totalProtein = mealItems.reduce((sum, item) => sum + item.protein, 0);
        const totalFiber = mealItems.reduce((sum, item) => sum + item.fiber, 0);

        if (currentCalories < targetCalories * 0.7) {
            suggestions.push("🍽️ Consider adding a protein source like dal or paneer");
        }

        if (totalProtein < 10) {
            suggestions.push("💪 Add more protein - try besan chilla or rajma");
        }

        if (totalFiber < 5) {
            suggestions.push("🌱 Include vegetables or brown rice for better fiber");
        }

        if (this.currentMeal === 'breakfast' && mealItems.length === 1) {
            suggestions.push("☕ How about adding a beverage like masala chai?");
        }

        return suggestions.length > 0 ? suggestions : ["✅ Your meal looks balanced!"];
    }

    updatePairedSuggestions() {
        const container = document.getElementById('paired-foods');
        const sectionElement = document.getElementById('paired-suggestions');
        
        if (!container || !sectionElement) return;

        const mealItems = this.dailyData[this.currentMeal];
        
        if (mealItems.length === 0) {
            sectionElement.classList.add('hidden');
            return;
        }

        const pairedFoods = this.getPairedFoodsForMeal(mealItems);
        
        if (pairedFoods.length === 0) {
            sectionElement.classList.add('hidden');
            return;
        }

        sectionElement.classList.remove('hidden');
        container.innerHTML = pairedFoods.map(food => 
            `<div class="paired-food-item" onclick="app.quickAddPairedFood('${food.key}')">
                <div>${food.name}</div>
                <div class="quick-food-calories">${food.calories} cal</div>
            </div>`
        ).join('');
    }

    getPairedFoodsForMeal(mealItems) {
        const pairedFoods = [];
        const existingKeys = mealItems.map(item => item.key);

        mealItems.forEach(item => {
            const pairings = this.getFoodPairings(item.key);
            pairings.forEach(pairingKey => {
                if (!existingKeys.includes(pairingKey)) {
                    const food = this.findFoodByKey(pairingKey);
                    if (food) {
                        pairedFoods.push({
                            key: pairingKey,
                            name: pairingKey.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                            calories: food.calories_per_serving
                        });
                    }
                }
            });
        });

        return pairedFoods.slice(0, 3); // Limit to 3 suggestions
    }

    findFoodByKey(key) {
        return this.foodDatabase.breakfast[key] || 
               this.foodDatabase.lunch_dinner[key] || 
               this.foodDatabase.snacks[key];
    }

    quickAddPairedFood(foodKey) {
        const food = this.findFoodByKey(foodKey);
        if (food) {
            this.openFoodModal(foodKey, food);
        }
    }

    generateAIRecommendations() {
        const container = document.getElementById('ai-suggestions');
        if (!container) return;

        const recommendations = this.getPersonalizedRecommendations();
        
        container.innerHTML = recommendations.map(rec => 
            `<div class="suggestion-card" onclick="app.quickAddRecommendation('${rec.key}')">
                <h4>${rec.name}</h4>
                <p>${rec.reason}</p>
                <div class="confidence-score">
                    🤖 ${rec.confidence}% match
                </div>
            </div>`
        ).join('');
    }

    getPersonalizedRecommendations() {
        const recommendations = [];
        const currentHour = new Date().getHours();
        
        if (currentHour < 12 && this.getMealCalories('breakfast') === 0) {
            // Morning recommendations
            if (this.currentUser?.breakfastSkipper) {
                recommendations.push({
                    key: 'sprouts_salad',
                    name: 'Light Sprouts Salad',
                    reason: 'Perfect light start for breakfast skippers',
                    confidence: 90
                });
            } else {
                recommendations.push({
                    key: 'idli_2pieces',
                    name: 'Healthy Idli',
                    reason: 'Easy to digest morning meal',
                    confidence: 85
                });
            }
        } else if (currentHour >= 12 && currentHour < 17) {
            // Afternoon recommendations
            recommendations.push({
                key: 'dal_tadka',
                name: 'Protein-Rich Dal',
                reason: 'Balanced nutrition for lunch',
                confidence: 88
            });
        } else if (currentHour >= 17) {
            // Evening recommendations
            if (this.currentUser?.lateEater) {
                recommendations.push({
                    key: 'moong_dal',
                    name: 'Light Moong Dal',
                    reason: 'Easy on stomach for late dinners',
                    confidence: 92
                });
            }
        }

        return recommendations.slice(0, 3);
    }

    quickAddRecommendation(foodKey) {
        const food = this.findFoodByKey(foodKey);
        if (food) {
            this.openFoodModal(foodKey, food);
        }
    }

    loadQuickAddFoods() {
        const container = document.getElementById('quick-add-foods');
        if (!container) return;

        const frequentFoods = this.getFrequentFoods();
        
        container.innerHTML = frequentFoods.map(food => 
            `<div class="quick-food-item" onclick="app.quickAddFood('${food.key}')">
                <div class="quick-food-name">${food.name}</div>
                <div class="quick-food-calories">${food.calories} cal</div>
            </div>`
        ).join('');
    }

    getFrequentFoods() {
        // Simulate frequently eaten foods based on history
        const frequent = [
            { key: 'chapati_roti', name: 'Chapati', calories: 80 },
            { key: 'dal_tadka', name: 'Dal Tadka', calories: 196 },
            { key: 'mixed_veg_sabzi', name: 'Mixed Vegetables', calories: 140 },
            { key: 'brown_rice_cooked', name: 'Brown Rice', calories: 216 },
            { key: 'idli_2pieces', name: 'Idli (2pcs)', calories: 80 }
        ];

        return frequent.slice(0, 5);
    }

    quickAddFood(foodKey) {
        const food = this.findFoodByKey(foodKey);
        if (food) {
            this.openFoodModal(foodKey, food);
        }
    }

    searchFoods(query) {
        const foodItems = document.querySelectorAll('.food-item');
        const searchTerm = query.toLowerCase();

        foodItems.forEach(item => {
            const foodName = item.querySelector('.food-name');
            if (foodName && foodName.textContent.toLowerCase().includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    filterFoods(filter) {
        const foodItems = document.querySelectorAll('.food-item');

        foodItems.forEach(item => {
            const foodKey = item.getAttribute('data-food-key');
            const food = this.findFoodByKey(foodKey);
            let shouldShow = true;

            if (filter === 'low-calorie' && food && food.calories_per_serving > 200) {
                shouldShow = false;
            } else if (filter === 'high-protein' && food && food.protein < 8) {
                shouldShow = false;
            } else if (filter === 'vegetarian') {
                const nonVegItems = ['chicken', 'fish', 'mutton'];
                if (nonVegItems.some(item => foodKey.includes(item))) {
                    shouldShow = false;
                }
            } else if (filter === 'recommended') {
                const aiScore = this.calculateAIScore(foodKey, food);
                shouldShow = aiScore >= 0.7;
            }

            item.style.display = shouldShow ? 'block' : 'none';
        });
    }

    getMealCalories(mealType) {
        return Math.round(this.dailyData[mealType].reduce((total, item) => total + item.calories, 0));
    }

    getTotalCalories() {
        return Math.round(Object.values(this.dailyData).flat().reduce((total, item) => total + item.calories, 0));
    }

    getTotalMacros() {
        const allItems = Object.values(this.dailyData).flat();
        return {
            protein: Math.round(allItems.reduce((total, item) => total + item.protein, 0)),
            carbs: Math.round(allItems.reduce((total, item) => total + item.carbs, 0)),
            fat: Math.round(allItems.reduce((total, item) => total + item.fat, 0))
        };
    }

    updateDashboard() {
        const totalCalories = this.getTotalCalories();
        const macros = this.getTotalMacros();

        // Update calorie status
        const calorieStatus = document.getElementById('calorie-status');
        if (calorieStatus) {
            calorieStatus.textContent = `${totalCalories} of ${this.targetCalories} calories consumed`;
        }
        
        const caloriesConsumed = document.getElementById('calories-consumed');
        if (caloriesConsumed) caloriesConsumed.textContent = totalCalories;

        // Update progress ring
        const progressPercentage = Math.min((totalCalories / this.targetCalories) * 100, 100);
        const circumference = 2 * Math.PI * 90;
        const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;
        const progressRing = document.getElementById('progress-ring-fill');
        if (progressRing) progressRing.style.strokeDashoffset = strokeDashoffset;

        // Update macros
        const proteinConsumed = document.getElementById('protein-consumed');
        const carbsConsumed = document.getElementById('carbs-consumed');
        const fatConsumed = document.getElementById('fat-consumed');
        
        if (proteinConsumed) proteinConsumed.textContent = `${macros.protein}g`;
        if (carbsConsumed) carbsConsumed.textContent = `${macros.carbs}g`;
        if (fatConsumed) fatConsumed.textContent = `${macros.fat}g`;

        // Update meal cards
        ['breakfast', 'lunch', 'dinner', 'snacks'].forEach(meal => {
            const card = document.querySelector(`[data-meal="${meal}"]`);
            if (card) {
                const mealCalories = this.getMealCalories(meal);
                const mealItems = this.dailyData[meal].length;
                
                const caloriesElement = card.querySelector('.meal-calories');
                const itemsElement = card.querySelector('.meal-items');
                
                if (caloriesElement) caloriesElement.textContent = `${mealCalories} calories`;
                if (itemsElement) itemsElement.textContent = `${mealItems} items`;
            }
        });

        // Update remaining calories
        const remaining = Math.max(0, this.targetCalories - totalCalories);
        const remainingElement = document.getElementById('remaining-calories');
        if (remainingElement) {
            remainingElement.textContent = remaining;
        }

        // Update suggested distribution
        const distribution = this.calculateSmartDistribution(remaining);
        const distributionElements = {
            'suggested-breakfast': distribution.breakfast,
            'suggested-lunch': distribution.lunch,
            'suggested-dinner': distribution.dinner,
            'suggested-snacks': distribution.snacks
        };

        Object.entries(distributionElements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) element.textContent = value;
        });
    }

    calculateSmartDistribution(remaining) {
        const currentHour = new Date().getHours();
        let distribution = { breakfast: 0, lunch: 0, dinner: 0, snacks: 0 };

        if (currentHour < 10) {
            // Morning - distribute across all meals
            distribution = {
                breakfast: Math.round(remaining * 0.25),
                lunch: Math.round(remaining * 0.35),
                dinner: Math.round(remaining * 0.3),
                snacks: Math.round(remaining * 0.1)
            };
        } else if (currentHour < 15) {
            // Afternoon - focus on lunch and dinner
            distribution = {
                breakfast: 0,
                lunch: Math.round(remaining * 0.5),
                dinner: Math.round(remaining * 0.4),
                snacks: Math.round(remaining * 0.1)
            };
        } else if (currentHour < 20) {
            // Evening - focus on dinner
            distribution = {
                breakfast: 0,
                lunch: 0,
                dinner: Math.round(remaining * 0.8),
                snacks: Math.round(remaining * 0.2)
            };
        } else {
            // Late evening - light snacks only
            distribution = {
                breakfast: 0,
                lunch: 0,
                dinner: Math.round(remaining * 0.6),
                snacks: Math.round(remaining * 0.4)
            };
        }

        return distribution;
    }

    loadSuggestions() {
        if (!this.currentUser) return;

        this.loadSuggestionCategory('breakfast-suggestions', this.getGoalBasedSuggestions('breakfast'));
        this.loadSuggestionCategory('lunch-dinner-suggestions', this.getGoalBasedSuggestions('lunch_dinner'));
        this.loadSuggestionCategory('snack-suggestions', this.getGoalBasedSuggestions('snacks'));
        this.loadSuggestionCategory('goal-suggestions', this.getSpecificGoalSuggestions());

        // Load personalized tip
        const personalizedTip = this.getPersonalizedTip();
        const dailyTip = document.getElementById('daily-tip');
        if (dailyTip) dailyTip.textContent = personalizedTip;
    }

    getGoalBasedSuggestions(category) {
        const goal = this.currentUser?.goal || 'balanced_diet';
        const suggestions = [];

        if (goal === 'weight_loss') {
            if (category === 'breakfast') {
                suggestions.push(
                    { food: 'sprouts_salad', reason: 'High protein, very low calorie, keeps you full' },
                    { food: 'oats_upma', reason: 'High fiber, sustained energy release' },
                    { food: 'idli_2pieces', reason: 'Fermented, probiotic, easy to digest' }
                );
            } else if (category === 'lunch_dinner') {
                suggestions.push(
                    { food: 'moong_dal', reason: 'Light protein, easy digestion, low calorie' },
                    { food: 'mixed_veg_sabzi', reason: 'Nutrient dense, high fiber, filling' }
                );
            } else {
                suggestions.push(
                    { food: 'dhokla_4pieces', reason: 'Steamed snack, fermented, guilt-free' }
                );
            }
        } else if (goal === 'muscle_gain') {
            if (category === 'breakfast') {
                suggestions.push(
                    { food: 'besan_chilla', reason: '12g protein, complete amino acids' },
                    { food: 'aloo_paratha', reason: 'High calories, carbs for energy' }
                );
            } else if (category === 'lunch_dinner') {
                suggestions.push(
                    { food: 'rajma', reason: '15g protein, complex carbs, muscle building' },
                    { food: 'palak_paneer', reason: 'High protein, calcium, iron rich' },
                    { food: 'chicken_curry', reason: 'Lean protein, essential amino acids' }
                );
            }
        }

        return suggestions;
    }

    getSpecificGoalSuggestions() {
        const goal = this.currentUser?.goal || 'balanced_diet';
        
        if (goal === 'weight_loss') {
            return [
                { food: 'sprouts_salad', reason: 'Protein-packed, very low calorie superfood' },
                { food: 'moong_dal', reason: 'Satisfying protein without excess calories' }
            ];
        } else if (goal === 'muscle_gain') {
            return [
                { food: 'rajma', reason: 'Plant protein powerhouse for muscle building' },
                { food: 'paneer', reason: 'Complete protein with calcium for bones' }
            ];
        } else {
            return [
                { food: 'dal_tadka', reason: 'Perfect protein-fiber balance for health' },
                { food: 'brown_rice_cooked', reason: 'Complex carbs for sustained energy' }
            ];
        }
    }

    loadSuggestionCategory(containerId, suggestions) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';

        suggestions.forEach(suggestion => {
            const food = this.findFoodByKey(suggestion.food);
            if (!food) return;

            const div = document.createElement('div');
            div.className = 'suggestion-item';
            
            const displayName = suggestion.food.replace(/_/g, ' ')
                .replace(/\b\w/g, l => l.toUpperCase())
                .replace(/(\d+)(pieces?|piece)/i, '$1 $2');

            div.innerHTML = `
                <div class="suggestion-header">
                    <div class="suggestion-name">${displayName}</div>
                    <div class="suggestion-calories">${food.calories_per_serving} cal</div>
                </div>
                <div class="suggestion-reason">${suggestion.reason}</div>
            `;

            div.addEventListener('click', () => {
                this.openFoodModal(suggestion.food, food);
            });

            container.appendChild(div);
        });
    }

    getPersonalizedTip() {
        const totalCalories = this.getTotalCalories();
        const macros = this.getTotalMacros();
        const tips = [...this.nutritionTips];

        // Add personalized tips based on current data
        if (totalCalories < this.targetCalories * 0.5) {
            tips.unshift("🚨 You're significantly under your calorie goal. Consider adding nutritious foods to meet your energy needs.");
        }

        if (macros.protein < 50) {
            tips.unshift("💪 Your protein intake seems low today. Try adding dal, paneer, or besan dishes for better muscle health.");
        }

        if (this.getMealCalories('breakfast') === 0 && new Date().getHours() > 10) {
            tips.unshift("🌅 Don't skip breakfast! It kickstarts your metabolism and provides energy for the day.");
        }

        return tips[Math.floor(Math.random() * Math.min(tips.length, 3))];
    }

    loadInsights() {
        this.loadEatingPatterns();
        this.loadNutritionalGaps();
        this.loadHabitSuggestions();
        this.loadFavoriteCombinations();
    }

    loadEatingPatterns() {
        const container = document.getElementById('eating-patterns');
        if (!container) return;

        const patterns = this.analyzeEatingPatterns();
        
        container.innerHTML = patterns.map(pattern => 
            `<div class="pattern-item">
                <div class="pattern-title">${pattern.title}</div>
                <div class="pattern-description">${pattern.description}</div>
            </div>`
        ).join('');
    }

    analyzeEatingPatterns() {
        const patterns = [];
        const totalCalories = this.getTotalCalories();
        
        // Meal timing patterns
        const currentHour = new Date().getHours();
        if (this.getMealCalories('breakfast') === 0 && currentHour > 11) {
            patterns.push({
                title: "⏰ Breakfast Skipper",
                description: "You often skip breakfast. Consider light options like idli or upma to jumpstart your metabolism."
            });
        }

        // Calorie distribution
        const dinnerCals = this.getMealCalories('dinner');
        if (dinnerCals > totalCalories * 0.5) {
            patterns.push({
                title: "🌙 Heavy Dinner Pattern",
                description: "Most of your calories come from dinner. Try balancing with larger breakfast and lunch."
            });
        }

        // Goal alignment
        if (this.currentUser?.goal === 'weight_loss' && totalCalories > this.targetCalories) {
            patterns.push({
                title: "🎯 Calorie Awareness",
                description: "You're slightly over your weight loss target. Focus on portion control and low-calorie foods."
            });
        }

        return patterns.length > 0 ? patterns : [{
            title: "✅ Balanced Eating",
            description: "Your eating patterns look balanced! Keep maintaining this healthy routine."
        }];
    }

    loadNutritionalGaps() {
        const container = document.getElementById('nutrition-gaps');
        if (!container) return;

        const gaps = this.analyzeNutritionalGaps();
        
        container.innerHTML = gaps.map(gap => 
            `<div class="gap-item">
                <div class="gap-title">${gap.title}</div>
                <div class="gap-description">${gap.description}</div>
            </div>`
        ).join('');
    }

    analyzeNutritionalGaps() {
        const gaps = [];
        const macros = this.getTotalMacros();
        const targetProtein = this.currentUser?.weight * 0.8 || 60;
        
        if (macros.protein < targetProtein * 0.7) {
            gaps.push({
                title: "🥩 Protein Gap",
                description: `You need ${Math.round(targetProtein - macros.protein)}g more protein. Try rajma, paneer, or chicken curry.`
            });
        }

        const totalFiber = Object.values(this.dailyData).flat()
            .reduce((total, item) => total + (item.fiber || 0), 0);
        
        if (totalFiber < 25) {
            gaps.push({
                title: "🌾 Fiber Deficiency",
                description: `Add ${Math.round(25 - totalFiber)}g fiber with vegetables, brown rice, and dal.`
            });
        }

        const vegCount = Object.values(this.dailyData).flat()
            .filter(item => item.key.includes('sabzi') || item.key.includes('veg')).length;
        
        if (vegCount < 2) {
            gaps.push({
                title: "🥬 Vegetable Intake",
                description: "Include more vegetables for vitamins and antioxidants. Try mixed veg sabzi or salads."
            });
        }

        return gaps.length > 0 ? gaps : [{
            title: "💯 Nutritionally Balanced",
            description: "Great job! Your nutrition profile looks well-balanced across all major nutrients."
        }];
    }

    loadHabitSuggestions() {
        const container = document.getElementById('habit-suggestions');
        if (!container) return;

        const habits = this.generateHabitSuggestions();
        
        container.innerHTML = habits.map(habit => 
            `<div class="habit-item">
                <div class="habit-title">${habit.title}</div>
                <div class="habit-description">${habit.description}</div>
            </div>`
        ).join('');
    }

    generateHabitSuggestions() {
        const suggestions = [];
        const currentHour = new Date().getHours();
        
        if (this.currentUser?.breakfastSkipper) {
            suggestions.push({
                title: "🌅 Breakfast Routine",
                description: "Start with just a glass of milk or a small fruit. Gradually build the breakfast habit."
            });
        }

        if (this.currentUser?.lateEater) {
            suggestions.push({
                title: "⏰ Dinner Timing",
                description: "Try to finish dinner by 8 PM. Set a reminder and prepare lighter meals for better sleep."
            });
        }

        suggestions.push({
            title: "💧 Hydration Habit",
            description: "Drink a glass of water before each meal. It aids digestion and helps control portions."
        });

        suggestions.push({
            title: "📱 Mindful Eating",
            description: "Eat without distractions. Chew slowly and appreciate the flavors of your Indian cuisine."
        });

        return suggestions;
    }

    loadFavoriteCombinations() {
        const container = document.getElementById('favorite-combinations');
        if (!container) return;

        const combinations = this.analyzeFavoriteCombinations();
        
        container.innerHTML = combinations.map(combo => 
            `<div class="combo-item">
                <div class="combo-title">${combo.title}</div>
                <div class="combo-description">${combo.description}</div>
            </div>`
        ).join('');
    }

    analyzeFavoriteCombinations() {
        // Simulate favorite combinations based on common patterns
        return [
            {
                title: "🍛 Classic Dal-Chawal",
                description: "You frequently combine dal with rice - a perfect protein-carb balance!"
            },
            {
                title: "🫓 Roti-Sabzi Pair",
                description: "Your go-to combination of chapati with vegetables provides fiber and nutrition."
            },
            {
                title: "☕ Tea Time Snacks",
                description: "You enjoy dhokla or pakoda with evening tea - a great regional preference!"
            }
        ];
    }

    updateGreeting() {
        const hour = new Date().getHours();
        let greeting;

        if (hour < 12) greeting = 'Good Morning!';
        else if (hour < 17) greeting = 'Good Afternoon!';
        else greeting = 'Good Evening!';

        const greetingText = document.getElementById('greeting-text');
        if (greetingText) greetingText.textContent = greeting;
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        const themeToggle = document.getElementById('theme-toggle');
        
        if (this.isDarkMode) {
            document.documentElement.setAttribute('data-color-scheme', 'dark');
            if (themeToggle) themeToggle.textContent = '☀️';
        } else {
            document.documentElement.setAttribute('data-color-scheme', 'light');
            if (themeToggle) themeToggle.textContent = '🌙';
        }
    }

    closeModal() {
        const modal = document.getElementById('food-modal');
        if (modal) modal.classList.add('hidden');
        this.selectedFood = null;
        this.currentQuantity = 1;
    }

    editProfile() {
        alert('Profile editing feature - would open a form to modify user preferences and goals');
    }

    resetDayData() {
        if (confirm('Are you sure you want to reset today\'s food data? This cannot be undone.')) {
            this.dailyData = {
                breakfast: [],
                lunch: [],
                dinner: [],
                snacks: []
            };
            this.updateDashboard();
            this.updateMealItems();
            alert('Today\'s data has been reset!');
        }
    }

    exportData() {
        const data = {
            user: this.currentUser,
            dailyData: this.dailyData,
            history: this.userHistory,
            date: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `food-tracker-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    loadUserData() {
        // Load any saved user data from localStorage if available
        // This is a placeholder for future localStorage implementation
    }

    showLoading() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) loadingOverlay.classList.remove('hidden');
    }

    hideLoading() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) loadingOverlay.classList.add('hidden');
    }
}

// Initialize the smart app
const app = new SmartIndianFoodTracker();

// Enhanced mobile optimizations
document.addEventListener('touchstart', function() {}, true);

// Prevent zoom on double tap
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Handle back button (if running as PWA)
window.addEventListener('popstate', function(event) {
    if (app.currentScreen !== 'dashboard') {
        app.switchScreen('dashboard');
    }
});

// Enhanced service worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('data:text/javascript,console.log("Smart Food Tracker SW registered")')
            .then(function(registration) {
                console.log('Smart ServiceWorker registration successful');
            }, function(err) {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}

// AI Notification simulation
setTimeout(() => {
    if (app.currentUser && app.getTotalCalories() === 0) {
        console.log('🤖 AI Suggestion: Time to log your first meal!');
    }
}, 300000); // 5 minutes after app load