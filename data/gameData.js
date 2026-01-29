// ゲームデータファイル
// レシピ、キャラクター、商品データを管理

// 商品データ
const PRODUCTS = {
    // バラ売り・まとめ買い商品
    bulk: [
        { id: 'cr', name: '人参', single: 80, bulk: { count: 3, price: 200 } },
        { id: 'cuc', name: 'きゅうり', single: 80, bulk: { count: 3, price: 200 } },
        { id: 'oni', name: 'たまねぎ', single: 80, bulk: { count: 3, price: 200 } },
        { id: 'pt', name: 'じゃがいも', single: 80, bulk: { count: 3, price: 200 } },
        { id: 'ng', name: 'ねぎ', single: 80, bulk: { count: 3, price: 200 } }
    ],
    // 単品・パック商品
    single: [
        { id: 'ap', name: 'リンゴ', price: 150 },
        { id: 'cab', name: 'キャベツ', price: 150 },
        { id: 'cor', name: 'とうもろこし', price: 150 },
        { id: 'tom', name: 'トマト', price: 100 },
        { id: 'p', name: '桃', price: 200 },
        { id: 'spt', name: 'サツマイモ', price: 350 },
        { id: 'sg', name: 'ソーセージ', price: 100 },
        { id: 'sb', name: 'サバ', price: 300 },
        { id: 'pb', name: '豚肉', price: 500 },
        { id: 'bf', name: '牛肉', price: 750 },
        { id: 'cz', name: 'チーズ', price: 500 },
        { id: 'gr', name: 'ぶどう', price: 500 },
        { id: 'st', name: 'いちご', price: 700 },
        { id: 'susi', name: '寿司', price: 2000 }
    ]
};

// お金データ
const MONEY = {
    bills: [
        { id: '10000', name: '一万円札', value: 10000 },
        { id: '5000', name: '五千円札', value: 5000 },
        { id: '1000', name: '千円札', value: 1000 }
    ],
    coins: [
        { id: 'c500', name: '500円玉', value: 500 },
        { id: 'c100', name: '100円玉', value: 100 },
        { id: 'c50', name: '50円玉', value: 50 },
        { id: 'c10', name: '10円玉', value: 10 },
        { id: 'c5', name: '5円玉', value: 5 },
        { id: 'c1', name: '1円玉', value: 1 }
    ]
};

// レシピデータ
const RECIPES = {
    ss: {
        name: '寿司の盛り合わせ',
        ingredients: ['susi']
    },
    cr: {
        name: 'カレーライス',
        ingredients: ['pt', 'cr', 'oni', 'pb', 'ap']
    },
    ng: {
        name: '肉じゃが',
        ingredients: ['pt', 'cr', 'oni', 'bf']
    },
    ps: {
        name: 'ポテトサラダ',
        ingredients: ['pt', 'sg', 'cuc']
    },
    okm: {
        name: 'お好み焼き',
        ingredients: ['cab', 'pb', 'ng']
    },
    pz: {
        name: 'ピザ',
        ingredients: ['cz', 'tom']
    },
    pr: {
        name: 'プルコギ',
        ingredients: ['bf', 'oni']
    },
    tk: {
        name: 'とんかつ',
        ingredients: ['pb', 'cab']
    },
    ftr: {
        name: 'フルーツタルト',
        ingredients: ['gr', 'st']
    },
    cp: {
        name: 'コーンポタージュ',
        ingredients: ['cor', 'oni']
    },
    mt: {
        name: '桃チーズ',
        ingredients: ['p', 'cz']
    },
    ysb: {
        name: '鯖の塩焼き',
        ingredients: ['sb']
    },
    yi: {
        name: '焼き芋',
        ingredients: ['spt']
    },
    yt: {
        name: '焼きとうもろこし',
        ingredients: ['cor']
    }
};

// 動物キャラクターデータ
const ANIMALS = [
    { 
        id: 'usg', 
        name: 'うさぎ', 
        emoji: '🐰',
        personality: '元気で明るい',
        messages: {
            request: 'ピカピカの野菜、買ってきてくれる？',
            requestBonus: '今日は多めに渡しておくね！あまったお金で甘いものも買っていいよ！',
            success: '上手にお買い物できたね！ありがとう！',
            bonus: 'わあ、これ食べたかったんだ！ありがとう！',
            bonusExtra: '甘いものまで買ってくれて嬉しいな！',
            perfect: 'ぴったりの金額で買えたなんてすごい！さすがだね！'
        }
    },
    { 
        id: 'yct', 
        name: 'ねこ', 
        emoji: '🐱',
        personality: 'のんびり屋さん',
        messages: {
            request: 'おなかすいたにゃ〜…。これを買ってきてほしいにゃ。',
            requestBonus: '今日は多めに渡しておくにゃ！お金が余ったら、おやつもよろしくにゃ。',
            success: '美味しい料理ができそうだにゃ！ありがとうにゃ！',
            bonus: 'わあ、これ食べたかったんだにゃ！ありがとうにゃ！',
            bonusExtra: 'おやつまで買ってくれるなんて優しいにゃ！',
            perfect: 'お金の計算がパーフェクトだにゃ！頭いいにゃ〜！'
        }
    },
    { 
        id: 'yhm', 
        name: 'ハムスター', 
        emoji: '🐹',
        personality: 'ちょこまか、丁寧',
        messages: {
            request: 'おつかい、お願いします！',
            requestBonus: '今日は多めに渡しておきますね！リストのものを買ったあと、もしお金が余ったら好きなものを追加してね！',
            success: 'とっても助かりました！ありがとうございます！',
            bonus: 'わあ、これ食べたかったんです！ありがとうございます！',
            bonusExtra: '好きなものまで選んでくれて嬉しいちゅー！',
            perfect: 'お金をぴったり使えてすごいちゅー！計算上手ですね！'
        }
    },
    { 
        id: 'ytp', 
        name: 'いぬ', 
        emoji: '🐶',
        personality: 'まじめで熱い',
        messages: {
            request: 'おいしいスープを作るぞ！頼んだぜ！',
            requestBonus: '今日は多めに渡しておくワン！あまったお金で、きみの好きなものも買っておいで！',
            success: 'また一緒にお買い物しようワン！よくやったワン！',
            bonus: 'わあ、これ食べたかったんだワン！ありがとうワン！',
            bonusExtra: 'きみの好きなものも買ってくれて嬉しいワン！',
            perfect: 'お金の使い方が上手だワン！完璧だワン！'
        }
    },
    { 
        id: 'ytr', 
        name: 'ひよこ', 
        emoji: '🐤',
        personality: 'ちょっと甘えん坊',
        messages: {
            request: 'おつかい、いけるかな？ぴよ。',
            requestBonus: '今日は多めに渡しておくぴよ！リストのほかに、おいしそうなものがあったら買ってきてもいいよ！',
            success: 'お買い物ありがとうぴよ！とっても嬉しいぴよ！',
            bonus: 'わあ、これ食べたかったんだぴよ！ありがとうぴよ！',
            bonusExtra: 'おいしそうなものまで選んでくれて嬉しいぴよ！',
            perfect: 'ぴったりの金額で買えてすごいぴよ！頭いいぴよ〜！'
        }
    }
];