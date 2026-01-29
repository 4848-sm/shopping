// UI管理
// 画面表示とユーザーインタラクションを管理

class UIManager {
    constructor() {
        this.currentScreen = 'home';
    }

    // 画面切り替え
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
        this.currentScreen = screenId;
    }

    // 動物表示
    renderAnimals() {
        const container = document.getElementById('animal-grid');
        if (!container) return;
        
        container.innerHTML = '';
        
        ANIMALS.forEach(animal => {
            const animalCard = document.createElement('div');
            animalCard.className = 'animal-card';
            animalCard.onclick = () => this.selectAnimal(animal.id);
            
            const animalImagePath = this.getAnimalImagePath(animal.id);
            
            animalCard.innerHTML = `
                <img src="${animalImagePath}" alt="${animal.name}" style="width: 150px; height: 150px; object-fit: contain; margin-bottom: 15px;">
                <div class="animal-name">${animal.name}</div>
            `;
            
            container.appendChild(animalCard);
        });
    }

    // 動物選択
    selectAnimal(animalId) {
        // 選択された動物を設定
        const selectedAnimal = ANIMALS.find(animal => animal.id === animalId);
        
        // ランダムにレシピを選択
        const recipeIds = Object.keys(RECIPES);
        const randomRecipeId = recipeIds[Math.floor(Math.random() * recipeIds.length)];
        
        // ゲームロジックで買い物を開始
        gameLogic.startShoppingWithAnimal(selectedAnimal, randomRecipeId);
        this.showRequestScreen();
    }

    // レシピ表示（使用しない）
    renderRecipes() {
        // この関数は使用しないが、互換性のため残す
    }

    // 金額をお金の組み合わせに分解
    calculateMoneyBreakdown(amount) {
        return moneyCalculator.calculateBreakdown(amount);
    }

    // 依頼画面を表示
    showRequestScreen() {
        const state = gameLogic.state;
        
        // 動物情報を設定
        document.getElementById('animal-title').textContent = 
            `${state.currentAnimal.name}からのお願い`;
        document.getElementById('animal-image').src = this.getAnimalImagePath(state.currentAnimal.id);
        
        // 買い物リストを表示（料理名は表示しない）
        const listHtml = state.shoppingList.map(id => {
            const bulkProduct = PRODUCTS.bulk.find(p => p.id === id);
            const singleProduct = PRODUCTS.single.find(p => p.id === id);
            const product = bulkProduct || singleProduct;
            return `• ${product.name}`;
        }).join('<br>');
        
        document.getElementById('shopping-list').innerHTML = listHtml;
        
        // 予算情報を表示
        document.getElementById('budget-info').textContent = `${state.budget}円`;
        
        // 予算のお金画像表示
        const moneyBreakdown = this.calculateMoneyBreakdown(state.budget);
        const budgetMoneyContainer = document.getElementById('budget-money-display');
        budgetMoneyContainer.innerHTML = moneyCalculator.generateMoneyImageHTML(moneyBreakdown, 'large');
        
        if (state.budgetType === 'bonus') {
            document.getElementById('budget-message').textContent = 
                '多めの予算です！リストの食材を買った後、余ったお金で好きなものを買ってもOK！';
        } else {
            document.getElementById('budget-message').textContent = 
                'この予算でリストの食材を買ってきてね！お金が余ったら好きな物を買っていいよ！';
        }
        
        this.showScreen('request-screen');
    }

    // バラ売り・まとめ買い商品の表示
    renderBulkProducts() {
        const container = document.getElementById('bulk-products');
        container.innerHTML = '';

        PRODUCTS.bulk.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            const discount = (product.single * product.bulk.count) - product.bulk.price;
            const imagePath = this.getImagePath(product.id);
            
            productCard.innerHTML = `
                <img src="${imagePath}" alt="${product.name}" class="product-image">
                <div class="product-name">${product.name}</div>
                <div class="bulk-options">
                    <div class="bulk-option" onclick="uiManager.addToCart('${product.id}', '${product.name}', ${product.single}, '1本')">
                        <div>1本</div>
                        <div class="product-price">${product.single}円</div>
                    </div>
                    <div class="bulk-option discount" onclick="uiManager.addToCart('${product.id}', '${product.name}', ${product.bulk.price}, '${product.bulk.count}本パック')">
                        <div>${product.bulk.count}本パック</div>
                        <div class="product-price">${product.bulk.price}円</div>
                        <div style="font-size: 0.8em; color: #ff6b6b;">${discount}円お得！</div>
                    </div>
                </div>
            `;
            
            container.appendChild(productCard);
        });
    }

    // 単品商品の表示
    renderSingleProducts() {
        const container = document.getElementById('single-products');
        container.innerHTML = '';

        PRODUCTS.single.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.onclick = () => this.addToCart(product.id, product.name, product.price, '1個');
            
            const imagePath = this.getImagePath(product.id);
            
            productCard.innerHTML = `
                <img src="${imagePath}" alt="${product.name}" class="product-image">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.price}円</div>
            `;
            
            container.appendChild(productCard);
        });
    }

    // お金の表示
    renderMoney() {
        // お札
        const billsContainer = document.getElementById('bills-grid');
        billsContainer.innerHTML = '';
        
        MONEY.bills.forEach(bill => {
            const moneyCard = document.createElement('div');
            moneyCard.className = 'money-card';
            moneyCard.onclick = () => this.addMoney(bill.value);
            
            const imagePath = this.getMoneyImagePath(bill.id);
            
            moneyCard.innerHTML = `
                <img src="${imagePath}" alt="${bill.name}" class="money-image">
                <div class="money-value">${bill.name}</div>
            `;
            
            billsContainer.appendChild(moneyCard);
        });

        // 硬貨
        const coinsContainer = document.getElementById('coins-grid');
        coinsContainer.innerHTML = '';
        
        MONEY.coins.forEach(coin => {
            const moneyCard = document.createElement('div');
            moneyCard.className = 'money-card';
            moneyCard.onclick = () => this.addMoney(coin.value);
            
            const imagePath = this.getMoneyImagePath(coin.id);
            
            moneyCard.innerHTML = `
                <img src="${imagePath}" alt="${coin.name}" class="money-image">
                <div class="money-value">${coin.name}</div>
            `;
            
            coinsContainer.appendChild(moneyCard);
        });
    }

    // 買い物リストチェック更新
    updateShoppingListCheck() {
        const state = gameLogic.state;
        displayManager.updateShoppingListCheck(state.shoppingList, state.cart);
    }

    // 予算表示更新
    updateBudgetDisplay() {
        const state = gameLogic.state;
        const spent = state.cart.reduce((sum, item) => sum + item.price, 0);
        displayManager.updateBudgetDisplay(state.budget, spent);
        
        // 予算オーバー警告
        const remaining = state.budget - spent;
        if (remaining < 0) {
            this.showBudgetWarning();
        }
    }

    // カート表示更新
    updateCart() {
        const state = gameLogic.state;
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalContainer = document.getElementById('cart-total');
        const checkoutBtn = document.getElementById('checkout-btn');
        
        if (state.cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart">まだ何も入っていません</div>';
            if (cartTotalContainer) cartTotalContainer.textContent = '合計: 0円';
            if (checkoutBtn) checkoutBtn.disabled = true;
            this.updateShoppingListCheck();
            this.updateBudgetDisplay();
            return;
        }
        
        cartItemsContainer.innerHTML = '';
        let total = 0;
        
        state.cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-details">${item.unit}</div>
                </div>
                <div class="cart-item-price">${item.price}円</div>
                <button class="remove-btn" onclick="uiManager.removeFromCart('${item.id}')">×</button>
            `;
            cartItemsContainer.appendChild(cartItem);
            total += item.price;
        });
        
        if (cartTotalContainer) cartTotalContainer.textContent = `合計: ${total}円`;
        
        // 買い物リストが完了しているかチェック
        const listCompleted = gameLogic.checkShoppingListCompleted();
        if (checkoutBtn) {
            checkoutBtn.disabled = !listCompleted || total > state.budget;
            if (listCompleted && total <= state.budget) {
                checkoutBtn.textContent = 'レジに行く';
            } else if (!listCompleted) {
                checkoutBtn.textContent = 'リストを完成させよう';
            } else {
                checkoutBtn.textContent = '予算オーバー';
            }
        }
        
        this.updateShoppingListCheck();
        this.updateBudgetDisplay();
    }

    // 支払い情報更新
    updatePaymentInfo() {
        const state = gameLogic.state;
        document.getElementById('paid-amount').textContent = state.paidAmount + '円';
        
        const change = state.paidAmount - state.totalAmount;
        document.getElementById('change-amount').textContent = Math.max(0, change) + '円';
        
        // 選択したお金の表示を更新
        this.updateSelectedMoneyDisplay();
        
        const completeBtn = document.getElementById('complete-btn');
        completeBtn.disabled = state.paidAmount < state.totalAmount;
    }

    // 選択したお金の表示を更新
    updateSelectedMoneyDisplay() {
        const state = gameLogic.state;
        displayManager.updateSelectedMoneyDisplay(state.selectedMoney);
    }

    // 結果画面表示
    showResultScreen() {
        const result = gameLogic.getPaymentResult();
        
        // 複数の完成した料理の画像を表示
        const completedDishContainer = document.getElementById('completed-dishes-area');
        completedDishContainer.innerHTML = '';
        
        // 料理画像エリア
        const dishesArea = document.createElement('div');
        dishesArea.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            margin-bottom: 30px;
        `;
        
        // 料理画像を表示
        const dishImagesContainer = document.createElement('div');
        dishImagesContainer.style.cssText = `
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            justify-content: center;
            margin-bottom: 20px;
        `;
        
        result.selectedRecipes.forEach((recipeId, index) => {
            const dishImage = document.createElement('img');
            dishImage.src = this.getCookImagePath(recipeId);
            dishImage.alt = RECIPES[recipeId].name;
            dishImage.style.cssText = `
                width: 150px;
                height: 120px;
                object-fit: cover;
                border-radius: 15px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            `;
            
            const dishContainer = document.createElement('div');
            dishContainer.style.cssText = `
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
            `;
            
            const dishName = document.createElement('div');
            dishName.textContent = RECIPES[recipeId].name;
            dishName.style.cssText = `
                margin-top: 8px;
                font-weight: bold;
                color: #333;
                font-size: 0.9em;
            `;
            
            dishContainer.appendChild(dishImage);
            dishContainer.appendChild(dishName);
            dishImagesContainer.appendChild(dishContainer);
        });
        
        dishesArea.appendChild(dishImagesContainer);
        
        // 結果メッセージとお釣り情報
        const infoArea = document.createElement('div');
        infoArea.style.cssText = `
            text-align: center;
            max-width: 400px;
        `;
        
        const resultMessage = document.createElement('div');
        resultMessage.className = 'result-message';
        resultMessage.textContent = result.resultMessage;
        resultMessage.style.cssText = `
            font-size: 2em;
            color: #4ECDC4;
            margin-bottom: 20px;
        `;
        
        const changeInfo = document.createElement('div');
        changeInfo.className = 'change-info';
        changeInfo.textContent = `お釣り: ${result.change}円`;
        changeInfo.style.cssText = `
            background: #f8f9fa;
            padding: 20px;
            border-radius: 15px;
            margin: 20px 0;
            font-size: 1.2em;
        `;
        
        infoArea.appendChild(resultMessage);
        infoArea.appendChild(changeInfo);
        dishesArea.appendChild(infoArea);
        
        completedDishContainer.appendChild(dishesArea);
        
        // ランダムに2匹の動物を選択して表示
        let messageHtml = `
            <div style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; margin-bottom: 20px;">
        `;
        
        // 全動物からランダムに2匹選択
        const shuffledAnimals = [...result.allAnimals].sort(() => Math.random() - 0.5);
        const selectedAnimals = shuffledAnimals.slice(0, 2);
        
        // 選択された2匹の動物の画像のみを表示
        selectedAnimals.forEach(animal => {
            messageHtml += `
                <div style="display: flex; align-items: center; justify-content: center;">
                    <img src="${this.getAnimalImagePath(animal.id)}" alt="${animal.name}" 
                         style="width: 500px; height: 500px; object-fit: contain;">
                </div>
            `;
        });
        
        messageHtml += `
            </div>
        `;
        
        if (result.bonusItems.length > 0) {
            messageHtml += `
                <div style="background: #fff8dc; padding: 15px; border-radius: 10px; border: 2px solid #ffc107; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <div style="font-weight: bold; margin-bottom: 10px; color: #8b4513;">
                        おまけで買ったもの:
                    </div>
                    <div style="color: #8b4513;">
                        ${result.bonusItems.map(item => `• ${item.name} (${item.price}円)`).join('<br>')}
                    </div>
                </div>
            `;
        }
        
        document.getElementById('animal-message').innerHTML = messageHtml;
        
        this.showScreen('result-screen');
    }

    // 画像パス生成関数
    getImagePath(id) {
        return displayManager.getImagePath('food', id);
    }

    getMoneyImagePath(id) {
        return displayManager.getImagePath('money', id);
    }

    getAnimalImagePath(id) {
        return displayManager.getImagePath('animal', id);
    }

    getCookImagePath(id) {
        return displayManager.getImagePath('cook', id);
    }

    // イベントハンドラー
    startShopping(recipeId) {
        // この関数は使用しないが、互換性のため残す
        gameLogic.startShopping(recipeId);
        this.showRequestScreen();
    }

    startShoppingWithBudget() {
        const state = gameLogic.state;
        const recipeNames = state.selectedRecipes.map(id => RECIPES[id].name);
        document.getElementById('recipe-name').textContent = recipeNames.join('・');
        
        this.showScreen('shopping-screen');
        this.renderBulkProducts();
        this.renderSingleProducts();
        this.updateShoppingListCheck();
        this.updateBudgetDisplay();
        this.updateCart();
    }

    addToCart(id, name, price, unit) {
        gameLogic.addToCart(id, name, price, unit);
        this.updateCart();
        this.showAddEffect();
    }

    removeFromCart(itemId) {
        gameLogic.removeFromCart(itemId);
        this.updateCart();
    }

    goToRegister() {
        if (gameLogic.goToRegister()) {
            const state = gameLogic.state;
            
            // 所持金チェック（予算と同じなので基本的に問題ないはず）
            if (!gameLogic.canAffordPayment(state.totalAmount)) {
                this.showErrorEffect('予算が足りません！');
                return;
            }
            
            document.getElementById('budget-amount').textContent = state.budget + '円';
            document.getElementById('total-amount').textContent = state.totalAmount + '円';
            document.getElementById('paid-amount').textContent = '0円';
            document.getElementById('change-amount').textContent = '0円';
            
            // 選択したお金の表示をリセット
            this.updateSelectedMoneyDisplay();
            
            this.renderMoney();
            this.showScreen('register-screen');
        }
    }

    addMoney(value) {
        const result = gameLogic.addMoney(value);
        
        if (result.success) {
            this.updatePaymentInfo();
            this.showMoneyEffect(result.message);
        } else {
            this.showErrorEffect(result.message);
        }
    }

    resetPayment() {
        gameLogic.resetPayment();
        this.updatePaymentInfo();
    }

    completePayment() {
        if (gameLogic.canCompletePayment()) {
            this.showResultScreen();
        }
    }

    goToHome() {
        gameLogic.state.reset();
        this.showScreen('home-screen');
    }

    goToShopping() {
        this.showScreen('shopping-screen');
    }

    // エフェクト表示
    showAddEffect() {
        displayManager.showEffect('カートに追加しました！', '#4ECDC4');
    }

    showMoneyEffect(message) {
        displayManager.showEffect(message, '#4ECDC4');
    }

    showErrorEffect(message) {
        displayManager.showEffect(message, '#ff4757');
    }

    showBudgetWarning() {
        displayManager.showEffect('予算オーバーです！', '#ff4757');
    }

    showEffect(text, color) {
        displayManager.showEffect(text, color);
    }

    // 初期化
    init() {
        this.renderAnimals();
        this.showScreen('home-screen');
    }
}

// グローバルUIマネージャーインスタンス
const uiManager = new UIManager();