// お金計算専用モジュール
// 金額の分解、表示、計算を管理

class MoneyCalculator {
    constructor() {
        this.moneyTypes = [
            ...MONEY.bills.sort((a, b) => b.value - a.value),
            ...MONEY.coins.sort((a, b) => b.value - a.value)
        ];
    }

    // 金額をお金の組み合わせに分解
    calculateBreakdown(amount) {
        const breakdown = [];
        let remaining = amount;
        
        this.moneyTypes.forEach(money => {
            const count = Math.floor(remaining / money.value);
            if (count > 0) {
                for (let i = 0; i < count; i++) {
                    breakdown.push({
                        id: money.id,
                        name: money.name,
                        value: money.value
                    });
                }
                remaining -= count * money.value;
            }
        });
        
        return breakdown;
    }

    // お金の画像HTML生成
    generateMoneyImageHTML(moneyList, imageSize = 'medium') {
        const sizes = {
            small: { width: 30, height: 25, fontSize: '0.7em', margin: '2px' },
            medium: { width: 50, height: 40, fontSize: '0.8em', margin: '5px' },
            large: { width: 90, height: 70, fontSize: '0.8em', margin: '5px' }
        };
        
        const size = sizes[imageSize];
        
        return moneyList.map(money => `
            <div style="display: flex; flex-direction: column; align-items: center; margin: ${size.margin};">
                <img src="money/${money.id}.png" alt="${money.name}" 
                     style="width: ${size.width}px; height: ${size.height}px; object-fit: contain;">
                <span style="font-size: ${size.fontSize}; color: #666; margin-top: 2px;">${money.value}円</span>
            </div>
        `).join('');
    }

    // 選択したお金を種類別に集計
    groupSelectedMoney(selectedMoney) {
        const moneyCount = {};
        selectedMoney.forEach(money => {
            if (moneyCount[money.id]) {
                moneyCount[money.id].count++;
            } else {
                moneyCount[money.id] = {
                    id: money.id,
                    name: money.name,
                    value: money.value,
                    count: 1
                };
            }
        });
        return Object.values(moneyCount);
    }
}

// グローバルインスタンス
const moneyCalculator = new MoneyCalculator();