// 表示管理専用モジュール
// UI表示の更新とレンダリングを管理

class DisplayManager {
    constructor() {
        this.imageBasePaths = {
            food: 'food/',
            money: 'money/',
            animal: 'animal/',
            cook: 'cook/'
        };
    }

    // 画像パス生成
    getImagePath(type, id, extension = '.jpg') {
        if (type === 'money') extension = '.png';
        return `${this.imageBasePaths[type]}${id}${extension}`;
    }

    // 買い物リストチェック表示更新
    updateShoppingListCheck(shoppingList, cart) {
        const container = document.getElementById('shopping-list-check');
        if (!shoppingList || shoppingList.length === 0) {
            container.innerHTML = '<div class="empty-cart">買い物リストがありません</div>';
            return;
        }
        
        container.innerHTML = '';
        shoppingList.forEach(ingredientId => {
            const product = this.findProduct(ingredientId);
            const inCart = cart.some(item => item.productId === ingredientId);
            
            const listItem = document.createElement('div');
            listItem.style.cssText = `
                display: flex;
                align-items: center;
                padding: 8px;
                margin-bottom: 5px;
                background: ${inCart ? '#e8f5e8' : '#fff'};
                border-radius: 8px;
                border-left: 4px solid ${inCart ? '#4ECDC4' : '#ddd'};
            `;
            
            listItem.innerHTML = `
                <span style="margin-right: 10px; font-size: 1.2em;">
                    ${inCart ? '✅' : '⭕'}
                </span>
                <span style="flex: 1; ${inCart ? 'text-decoration: line-through; color: #666;' : ''}">${product.name}</span>
            `;
            
            container.appendChild(listItem);
        });
    }

    // 予算表示更新
    updateBudgetDisplay(budget, spent) {
        const remaining = budget - spent;
        
        document.getElementById('budget-display').textContent = `${budget}円`;
        document.getElementById('spent-display').textContent = `${spent}円`;
        document.getElementById('remaining-display').textContent = `${remaining}円`;
        
        // 予算オーバー警告
        const remainingElement = document.getElementById('remaining-display');
        if (remaining < 0) {
            remainingElement.style.color = '#ff4757';
            remainingElement.parentElement.style.background = '#ffe6e6';
        } else {
            remainingElement.style.color = '#333';
            remainingElement.parentElement.style.background = '#f8f9fa';
        }
    }

    // 選択したお金の表示更新
    updateSelectedMoneyDisplay(selectedMoney) {
        const container = document.getElementById('selected-money-display');
        
        if (selectedMoney.length === 0) {
            container.innerHTML = '<span style="color: #999; font-style: italic;">まだ選択されていません</span>';
            return;
        }
        
        const groupedMoney = moneyCalculator.groupSelectedMoney(selectedMoney);
        let displayHtml = '';
        
        groupedMoney.forEach(money => {
            for (let i = 0; i < money.count; i++) {
                displayHtml += moneyCalculator.generateMoneyImageHTML([money], 'medium');
            }
        });
        
        container.innerHTML = displayHtml;
    }

    // 商品検索ヘルパー
    findProduct(id) {
        const bulkProduct = PRODUCTS.bulk.find(p => p.id === id);
        const singleProduct = PRODUCTS.single.find(p => p.id === id);
        return bulkProduct || singleProduct;
    }

    // エフェクト表示
    showEffect(text, color) {
        const effect = document.createElement('div');
        effect.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${color};
            color: white;
            padding: 10px 20px;
            border-radius: 10px;
            font-weight: bold;
            z-index: 1000;
            animation: fadeInOut 1s ease-in-out;
        `;
        effect.textContent = text;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                50% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(effect);
        setTimeout(() => {
            if (document.body.contains(effect)) {
                document.body.removeChild(effect);
            }
            if (document.head.contains(style)) {
                document.head.removeChild(style);
            }
        }, 1000);
    }
}

// グローバルインスタンス
const displayManager = new DisplayManager();