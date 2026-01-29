// ゲームロジック管理（簡素化版）
// ゲーム状態とビジネスロジックを管理

class GameState {
    constructor() {
        this.reset();
    }

    reset() {
        this.currentScreen = 'home';
        this.currentRecipe = '';
        this.selectedRecipes = [];
        this.currentAnimal = null;
        this.shoppingList = [];
        this.budget = 0;
        this.budgetType = 'normal';
        this.cart = [];
        this.totalAmount = 0;
        this.paidAmount = 0;
        this.playerBalance = 0;
        this.selectedMoney = [];
    }
}

class GameLogic {
    constructor() {
        this.state = new GameState();
    }

    // 動物を指定して買い物開始
    startShoppingWithAnimal(animal, recipeId) {
        this.state.currentAnimal = animal;
        
        // 複数レシピを選択（2-3品）
        this._selectMultipleRecipes();
        
        // 選択されたレシピから買い物リスト作成
        this._createShoppingListFromMultipleRecipes();
        
        // 予算計算
        this._calculateBudget();
        
        return this.state;
    }

    // 複数レシピ選択（プライベートメソッド）
    _selectMultipleRecipes() {
        const allRecipeIds = Object.keys(RECIPES);
        const recipeCount = Math.floor(Math.random() * 2) + 2; // 2-3品
        
        this.state.selectedRecipes = [];
        const availableRecipes = [...allRecipeIds];
        
        for (let i = 0; i < recipeCount && availableRecipes.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * availableRecipes.length);
            const selectedRecipe = availableRecipes.splice(randomIndex, 1)[0];
            this.state.selectedRecipes.push(selectedRecipe);
        }
        
        // 最初のレシピを現在のレシピとして設定（互換性のため）
        this.state.currentRecipe = this.state.selectedRecipes[0];
    }

    // 複数レシピから買い物リスト作成（プライベートメソッド）
    _createShoppingListFromMultipleRecipes() {
        this.state.shoppingList = [];
        
        // 選択されたレシピの材料を全て追加
        this.state.selectedRecipes.forEach(recipeId => {
            const recipe = RECIPES[recipeId];
            recipe.ingredients.forEach(ingredient => {
                if (!this.state.shoppingList.includes(ingredient)) {
                    this.state.shoppingList.push(ingredient);
                }
            });
        });
        
        // 1〜2品をランダム追加
        const allProductIds = [
            ...PRODUCTS.bulk.map(p => p.id),
            ...PRODUCTS.single.map(p => p.id)
        ];
        
        const availableProducts = allProductIds.filter(id => !this.state.shoppingList.includes(id));
        const additionalCount = Math.floor(Math.random() * 2) + 1;
        
        for (let i = 0; i < additionalCount && availableProducts.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * availableProducts.length);
            const selectedProduct = availableProducts.splice(randomIndex, 1)[0];
            this.state.shoppingList.push(selectedProduct);
        }
    }

    // 予算計算（プライベートメソッド）
    _calculateBudget() {
        const minCost = this.calculateMinimumCost(this.state.shoppingList);
        const bonusChance = Math.random();
        
        if (bonusChance > 0.6) {
            this.state.budgetType = 'bonus';
            const baseAmount = Math.ceil((minCost + 300) / 100) * 100;
            this.state.budget = baseAmount;
        } else {
            this.state.budgetType = 'normal';
            const baseAmount = Math.ceil((minCost + 50) / 50) * 50;
            this.state.budget = baseAmount;
        }
        
        this.state.playerBalance = this.state.budget;
    }

    // 最低コスト計算
    calculateMinimumCost(ingredients) {
        let cost = 0;
        ingredients.forEach(ingredientId => {
            const bulkProduct = PRODUCTS.bulk.find(p => p.id === ingredientId);
            if (bulkProduct) {
                cost += bulkProduct.single;
                return;
            }
            
            const singleProduct = PRODUCTS.single.find(p => p.id === ingredientId);
            if (singleProduct) {
                cost += singleProduct.price;
            }
        });
        return cost;
    }

    // カート操作
    addToCart(id, name, price, unit) {
        const item = {
            id: id + '_' + Date.now(),
            productId: id,
            name: name,
            price: price,
            unit: unit
        };
        
        this.state.cart.push(item);
        return item;
    }

    removeFromCart(itemId) {
        this.state.cart = this.state.cart.filter(item => item.id !== itemId);
    }

    // お金操作
    addMoney(value) {
        if (this.state.paidAmount + value > this.state.playerBalance) {
            return {
                success: false,
                message: 'お金が足りません！'
            };
        }
        
        this.state.paidAmount += value;
        
        const moneyItem = [...MONEY.bills, ...MONEY.coins].find(m => m.value === value);
        if (moneyItem) {
            this.state.selectedMoney.push({
                id: moneyItem.id,
                name: moneyItem.name,
                value: value
            });
        }
        
        return {
            success: true,
            message: `${value}円を追加しました`
        };
    }

    resetPayment() {
        this.state.paidAmount = 0;
        this.state.selectedMoney = [];
    }

    // チェック機能
    checkShoppingListCompleted() {
        if (!this.state.shoppingList || this.state.shoppingList.length === 0) return true;
        return this.state.shoppingList.every(ingredientId => 
            this.state.cart.some(item => item.productId === ingredientId)
        );
    }

    getBonusItems() {
        if (!this.state.shoppingList || this.state.shoppingList.length === 0) return [];
        return this.state.cart.filter(item => !this.state.shoppingList.includes(item.productId));
    }

    canAffordPayment(amount) {
        return amount <= this.state.playerBalance;
    }

    canCompletePayment() {
        return this.state.paidAmount >= this.state.totalAmount;
    }

    goToRegister() {
        if (this.state.cart.length === 0) return false;
        this.state.totalAmount = this.state.cart.reduce((sum, item) => sum + item.price, 0);
        this.state.paidAmount = 0;
        return true;
    }

    // 結果データ取得
    getPaymentResult() {
        const change = this.state.paidAmount - this.state.totalAmount;
        const listCompleted = this.checkShoppingListCompleted();
        const bonusItems = this.getBonusItems();
        
        let resultMessage = '';
        let animalMessage = '';
        
        if (change === 0) {
            resultMessage = 'ぴったり！すごいね！';
            animalMessage = this.state.currentAnimal.messages.perfect;
        } else if (this.state.budgetType === 'bonus' && bonusItems.length > 0) {
            resultMessage = 'リストも完成！おまけも買えたね！';
            animalMessage = this._getBonusMessage(bonusItems);
        } else if (listCompleted) {
            resultMessage = `${this.state.selectedRecipes.length}品の料理が完成！`;
            animalMessage = this.state.currentAnimal.messages.success;
        } else {
            resultMessage = 'お疲れさま！';
            animalMessage = this.state.currentAnimal.messages.success;
        }
        
        return {
            resultMessage,
            animalMessage,
            change,
            bonusItems,
            selectedRecipes: this.state.selectedRecipes || [this.state.currentRecipe],
            recipeNames: (this.state.selectedRecipes || [this.state.currentRecipe]).map(id => RECIPES[id].name),
            animal: this.state.currentAnimal,
            allAnimals: ANIMALS // 全動物データを追加
        };
    }

    // ボーナスメッセージ取得（プライベートメソッド）
    _getBonusMessage(bonusItems) {
        const hasSweets = bonusItems.some(item => 
            ['ap', 'p', 'st', 'gr'].includes(item.productId)
        );
        const hasSnacks = bonusItems.some(item => 
            ['sg', 'cz'].includes(item.productId)
        );
        
        if (this.state.currentAnimal.id === 'usg' && hasSweets) {
            return this.state.currentAnimal.messages.bonusExtra;
        } else if (this.state.currentAnimal.id === 'yct' && hasSnacks) {
            return this.state.currentAnimal.messages.bonusExtra;
        } else {
            return this.state.currentAnimal.messages.bonusExtra;
        }
    }
}

// グローバルゲームロジックインスタンス
const gameLogic = new GameLogic();