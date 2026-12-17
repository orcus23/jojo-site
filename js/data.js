/* =========================================================
   JOJO 粉絲站｜資料檔（想改文字、加角色、換題目，改這裡就好）
   範圍：第 1–6 部（第 7、8、9 部暫不納入）
   譯名以台灣常見用法為主，可自行調整。
   ========================================================= */

/* 配色（60-30-10）：
   60% 墨紫  --ink     背景
   30% 皇家紫 --violet  面板、卡片
   10% 黃金  --gold    按鈕、重點
   第 1–6 部各有一個「部別色」，只用在小面積的標籤、色帶。 */

window.JOJO = window.JOJO || {};

/* ---------- 六部曲 ---------- */
JOJO.PARTS = [
  {
    id: 1, roman: 'I', color: '#4c7dff',
    title: '幻影血脈', jp: 'ファントムブラッド', en: 'Phantom Blood',
    year: '1880 年代', place: '英國', power: '波紋',
    heroId: 'jonathan', villain: 'DIO（迪奧·布蘭度）',
    tagline: '紳士與吸血鬼的血脈起點',
    summary: '喬斯達家收養了野心勃勃的少年 DIO。他得到神祕的「石鬼面」後變成吸血鬼，喬納森為了守護家人，學會以呼吸產生能量的「波紋」，與他展開宿命的對決。',
    keywords: ['石鬼面', '波紋', '紳士']
  },
  {
    id: 2, roman: 'II', color: '#ff5c7a',
    title: '戰鬥潮流', jp: 'バトルトレンド', en: 'Battle Tendency',
    year: '1938 年', place: '美國・義大利等地', power: '波紋',
    heroId: 'joseph', villain: '柱之男',
    tagline: '耍小聰明的英雄與古代戰士',
    summary: '喬納森的孫子喬瑟夫，個性愛開玩笑、腦筋動得快。為了對付創造出石鬼面的古代存在「柱之男」，他接受波紋訓練，用機智和一點點運氣打出一場場逆轉戰。',
    keywords: ['柱之男', '智鬥', '波紋修行']
  },
  {
    id: 3, roman: 'III', color: '#2ec4b6',
    title: '星塵遠征軍', jp: 'スターダストクルセイダース', en: 'Stardust Crusaders',
    year: '1989 年', place: '日本→埃及', power: '替身',
    heroId: 'jotaro', villain: 'DIO',
    tagline: '五十天內，從日本跑到埃及',
    summary: '高中生承太郎覺醒了名為「替身」的力量。為了拯救母親，他與祖父喬瑟夫等夥伴踏上橫跨多國的旅程，每一站都有能力各異的替身使者等著他們。這一部開啟了「替身」的世界，替身多以塔羅牌命名。',
    keywords: ['替身初登場', '塔羅牌', '埃及']
  },
  {
    id: 4, roman: 'IV', color: '#ff7ac6',
    title: '不滅鑽石', jp: 'ダイヤモンドは砕けない', en: 'Diamond Is Unbreakable',
    year: '1999 年', place: '日本・杜王町', power: '替身',
    heroId: 'josuke', villain: '吉良吉影',
    tagline: '平凡小鎮裡的奇妙日常',
    summary: '故事集中在虛構的日本小鎮「杜王町」。高中生仗助和夥伴們，要在日常生活裡找出潛伏在小鎮的危險人物。這一部節奏像推理懸疑加校園日常，替身名稱多取自西洋歌曲與樂團。',
    keywords: ['杜王町', '日常系冒險', '推理感']
  },
  {
    id: 5, roman: 'V', color: '#ff9f1c',
    title: '黃金之風', jp: '黄金の風', en: 'Golden Wind',
    year: '2001 年', place: '義大利', power: '替身',
    heroId: 'giorno', villain: '迪亞波羅',
    tagline: '黑幫世界裡的黃金夢想',
    summary: '少年喬魯諾懷抱著「成為黑幫之星」的夢想，加入義大利黑幫組織「Passione」，想從內部改變它。他與布加拉提小隊一起接下護送任務，也一步步走進組織的核心。',
    keywords: ['黑幫', '義大利', '夢想']
  },
  {
    id: 6, roman: 'VI', color: '#7bed9f',
    title: '石之海', jp: 'ストーンオーシャン', en: 'Stone Ocean',
    year: '2011 年', place: '美國・佛羅里達', power: '替身',
    heroId: 'jolyne', villain: '普奇神父',
    tagline: '監獄裡的父女羈絆',
    summary: '承太郎的女兒徐倫被人陷害入獄，關進佛羅里達的綠色海豚街監獄。為了救出陷入危機的父親，她必須在高牆裡和獄中的替身使者們戰鬥。',
    keywords: ['監獄', '第一位女性 JOJO', '父女']
  }
];

/* ---------- 歷代 JOJO ---------- */
JOJO.CHARACTERS = [
  {
    id: 'jonathan', partId: 1, name: '喬納森·喬斯達', jp: 'ジョナサン・ジョースター', en: 'Jonathan Joestar',
    ability: '波紋', abilityDetail: '波紋（以呼吸生成的能量）',
    traits: ['紳士', '正直', '不屈'],
    quoteLabel: '招牌招式', quote: '山吹色波紋疾走', quoteSub: 'Sunlight Yellow Overdrive',
    profile: '第 1 部的主角，初代 JOJO。出身英國名門喬斯達家，是個溫柔又有原則的紳士。面對養兄弟 DIO 的陰謀，他靠著意志與波紋一步步站穩腳步。',
    fun: '就算在生死對決裡，他也先守住紳士的風度，這就是他最帥的地方。'
  },
  {
    id: 'joseph', partId: 2, name: '喬瑟夫·喬斯達', jp: 'ジョセフ・ジョースター', en: 'Joseph Joestar',
    ability: '波紋＋替身', abilityDetail: '波紋；替身「隱者之紫」',
    traits: ['機智', '愛開玩笑', '不拘小節'],
    quoteLabel: '招牌台詞', quote: '你的下一句話是「……」！', quoteSub: 'Your next line is …',
    profile: '第 2 部的主角，喬納森的孫子。總是邊逃邊想辦法，靠心理戰和小聰明逆轉局勢。到了第 3 部，他為了拯救女兒荷莉，和承太郎一起前往埃及，也是旅途中的重要夥伴。',
    fun: '他最愛搶先說出對手的下一句話，再欣賞對方臉色大變的樣子。'
  },
  {
    id: 'jotaro', partId: 3, name: '空條承太郎', jp: '空条承太郎', en: 'Jotaro Kujo',
    ability: '替身', abilityDetail: '替身「白金之星」',
    traits: ['冷酷', '重情義', '行動派'],
    quoteLabel: '招牌口頭禪', quote: 'やれやれだぜ', quoteSub: '真是傷腦筋啊',
    profile: '第 3 部的主角，17 歲的不良少年。外表冷淡、嘴上不饒人，但對家人與夥伴的情義比誰都重。白金之星的連打吶喊「ORA ORA」成為全系列最有名的聲音之一。',
    fun: '他的帽子和頭髮幾乎融為一體，到底哪裡是帽子、哪裡是頭髮，粉絲們討論了很多年。'
  },
  {
    id: 'josuke', partId: 4, name: '東方仗助', jp: '東方仗助', en: 'Josuke Higashikata',
    ability: '替身', abilityDetail: '替身「瘋狂鑽石」',
    traits: ['善良', '重義氣', '髮型是逆鱗'],
    quoteLabel: '連打吶喊', quote: 'ドラララララ', quoteSub: 'DORA DORA DORA',
    profile: '第 4 部的主角，16 歲的高中生。平常嘻嘻哈哈，但最討厭有人亂說他的髮型。他的替身能修復東西，也成為杜王町夥伴們最可靠的後盾。',
    fun: '千萬、千萬不要提他的髮型！不管是稱讚還是隨口一問，都請當作什麼都沒看到。',
    egg: 'hair'
  },
  {
    id: 'giorno', partId: 5, name: '喬魯諾·喬巴拿', jp: 'ジョルノ・ジョバァーナ', en: 'Giorno Giovanna',
    ability: '替身', abilityDetail: '替身「黃金體驗」',
    traits: ['沉著', '有夢想', '外柔內剛'],
    quoteLabel: '招牌宣言', quote: '我，喬魯諾·喬巴拿，有一個夢想', quoteSub: 'ジョルノ・ジョバァーナには夢がある',
    profile: '第 5 部的主角，15 歲的少年。外表安靜優雅，內心卻有非常堅定的目標。他的替身擁有賦予生命的力量，連打時的吶喊是「無駄無駄無駄」。',
    fun: '他外套上的愛心鏤空和瓢蟲胸針是最好認的招牌打扮，一眼就知道是他。'
  },
  {
    id: 'jolyne', partId: 6, name: '空條徐倫', jp: '空条徐倫', en: 'Jolyne Cujoh',
    ability: '替身', abilityDetail: '替身「石之自由」',
    traits: ['倔強', '堅強', '重親情'],
    quoteLabel: '連打吶喊', quote: 'オラオラオラ', quoteSub: 'ORA ORA ORA',
    profile: '第 6 部的主角，系列第一位女性 JOJO，承太郎的女兒。被陷害入獄後，她把憤怒與悲傷化為戰鬥的力量，用「石之自由」把身體化成絲線，在牢房中找出一條活路。',
    fun: '她和父親一樣是「連打派」，但出手更靈活、更有創意。'
  }
];

/* 血脈關係（簡單版） */
JOJO.FAMILY = [
  { from: 'jonathan', rel: '孫子', to: 'joseph' },
  { from: 'joseph',   rel: '孫子', to: 'jotaro' },
  { from: 'joseph',   rel: '兒子', to: 'josuke' },
  { from: 'jotaro',   rel: '女兒', to: 'jolyne' }
];

/* ---------- 替身（測驗結果；只收第 3–6 部主角團與主要反派） ----------
   v = [熱血, 冷靜, 機智, 羈絆, 自由]，0–5   */
JOJO.AXES = [
  { key: 'hot',  label: '熱血' },
  { key: 'cool', label: '冷靜' },
  { key: 'wit',  label: '機智' },
  { key: 'bond', label: '羈絆' },
  { key: 'free', label: '自由' }
];

/* g = 原作「替身屬性」六項評價（A–E）：破壞力、速度、射程距離、持久力、精密動作性、成長性
   （數值整理自 JoJo Wiki 的 Stand Stats）。第 7–9 部、與劇透較重的替身暫不收錄。 */
JOJO.STAT_LABELS = ['破壞力', '速度', '射程距離', '持久力', '精密動作性', '成長性'];

JOJO.STANDS = [
  { id: 'star-platinum', partId: 3, name: '白金之星', jp: 'スタープラチナ', en: 'Star Platinum', user: '空條承太郎',
    v: [5, 4, 1, 2, 1], g: ['A','A','C','A','A','A'], color: '#4cc9f0', sfx: 'ORA ORA ORA',
    ability: '擁有驚人的力量、速度與精準度，近距離格鬥幾乎沒有對手。',
    match: '你做事乾脆、說到做到，嘴上不多說，關鍵時刻卻最可靠。' },
  { id: 'the-world', partId: 3, name: '世界', jp: 'ザ・ワールド', en: 'The World', user: 'DIO',
    v: [2, 5, 4, 0, 3], g: ['A','A','C','A','B','B'], color: '#ffd23f', sfx: 'MUDA MUDA MUDA',
    ability: '最大的特色是「停止時間」。在被停下的世界裡，只有本人能自由行動。',
    match: '你冷靜、有野心，喜歡掌握全局，習慣用腦袋把事情安排得剛剛好。' },
  { id: 'hermit-purple', partId: 3, name: '隱者之紫', jp: 'ハーミットパープル', en: 'Hermit Purple', user: '喬瑟夫·喬斯達',
    v: [1, 1, 5, 3, 5], g: ['D','C','D','A','D','E'], color: '#b388ff', sfx: 'OH MY GOD!',
    ability: '從手中放出帶刺的紫色藤蔓，可以捆綁、攻擊，還能用來占卜和蒐集情報。',
    match: '你腦筋動得快、愛耍小聰明，嘴上愛開玩笑，其實很在乎身邊的人。' },
  { id: 'silver-chariot', partId: 3, name: '銀色戰車', jp: 'シルバーチャリオッツ', en: 'Silver Chariot', user: '波魯納雷夫',
    v: [5, 1, 1, 5, 2], g: ['C','A','C','B','B','C'], color: '#cfd8dc', sfx: 'ORA ORA ORA',
    ability: '手持細劍的騎士型替身，劍技與速度極高，還能卸下盔甲換取更快的動作。',
    match: '你重情重義、遇到不公平就想站出來，是會為了夥伴拔劍的人。' },
  { id: 'magicians-red', partId: 3, name: '紅色魔術師', jp: 'マジシャンズレッド', en: "Magician's Red", user: '阿布德爾',
    v: [2, 5, 3, 4, 1], g: ['B','B','C','B','C','D'], color: '#ff6b4a', sfx: '',
    ability: '能操縱火焰的替身，攻擊範圍大，也能用火焰傳遞訊息。',
    match: '你沉穩可靠，像大哥大姊一樣能讓整個團隊安心。' },
  { id: 'hierophant-green', partId: 3, name: '綠色法皇', jp: 'ハイエロファントグリーン', en: 'Hierophant Green', user: '花京院典明',
    v: [2, 4, 5, 3, 2], g: ['C','B','A','B','C','D'], color: '#3ddc97', sfx: '',
    ability: '由綠色的觸手狀身體組成，能從遠距離射出「翡翠水花」，也可以鑽進縫隙偵查。',
    match: '你有禮貌、心思細膩，習慣站在後方觀察，在朋友需要時從遠處精準出手。' },
  { id: 'the-fool', partId: 3, name: '愚者', jp: 'ザ・フール', en: 'The Fool', user: '伊奇',
    v: [3, 1, 3, 2, 5], g: ['B','C','D','C','D','C'], color: '#d9b382', sfx: '',
    ability: '由沙子構成，能自由變形、飛行，也能把身體化成沙塵躲過攻擊。',
    match: '你個性鮮明、有點傲嬌，不愛被管，但真的需要你的時候，你一定出現。' },
  { id: 'crazy-diamond', partId: 4, name: '瘋狂鑽石', jp: 'クレイジー・ダイヤモンド', en: 'Crazy Diamond', user: '東方仗助',
    v: [3, 2, 2, 5, 3], g: ['A','A','D','B','B','C'], color: '#ff8ad8', sfx: 'DORA DORA DORA',
    ability: '能「修復」被破壞的物品與受傷的人，但不能治療自己，也不能讓死者復活。',
    match: '你心地善良、講義氣，朋友有事你第一個到；只是有些小堅持不能被亂碰。' },
  { id: 'heavens-door', partId: 4, name: '天堂之門', jp: 'ヘブンズ・ドアー', en: "Heaven's Door", user: '岸邊露伴',
    v: [2, 3, 5, 0, 5], g: ['D','B','B','B','C','A'], color: '#f4a261', sfx: '',
    ability: '能把人變成「書」，閱讀對方的經歷，還可以在書頁上寫入指令。',
    match: '你好奇心旺盛、有強烈的個人風格，願意為了作品或興趣鑽得很深。' },
  { id: 'killer-queen', partId: 4, name: '殺手皇后', jp: 'キラークイーン', en: 'Killer Queen', user: '吉良吉影',
    v: [1, 5, 4, 0, 2], g: ['A','B','D','B','B','A'], color: '#e0aaff', sfx: '',
    ability: '能把觸碰到的東西變成炸彈。本體只想過安靜平穩的生活。',
    match: '你重視平靜與細節，做事一絲不苟，只是別去打擾你的步調。' },
  { id: 'gold-experience', partId: 5, name: '黃金體驗', jp: 'ゴールド・エクスペリエンス', en: 'Gold Experience', user: '喬魯諾·喬巴拿',
    v: [3, 4, 4, 4, 3], g: ['C','A','C','D','C','A'], color: '#ffc300', sfx: 'MUDA MUDA MUDA',
    ability: '能賦予無生命的物體生命，把石頭變成青蛙、花朵或其他生物。',
    match: '你外表溫和、內心有主見，對夢想很認真，也懂得為夥伴著想。' },
  { id: 'sticky-fingers', partId: 5, name: '鋼鍊手指', jp: 'スティッキィ・フィンガーズ', en: 'Sticky Fingers', user: '布加拉提',
    v: [3, 4, 2, 5, 1], g: ['A','A','C','D','C','D'], color: '#5dade2', sfx: 'ARI ARI ARI',
    ability: '拳頭打中的地方能裝上拉鍊，把物體或身體拆開、接合，還能打開空間逃走。',
    match: '你是團隊裡可靠的大哥大姊，講義氣，一旦下定決心就不回頭。' },
  { id: 'stone-free', partId: 6, name: '石之自由', jp: 'ストーン・フリー', en: 'Stone Free', user: '空條徐倫',
    v: [4, 1, 2, 3, 5], g: ['A','B','C','A','C','A'], color: '#4ad1c6', sfx: 'ORA ORA ORA',
    ability: '把身體解開成細長的絲線，可以編織、捆綁、偵測，也能當作逃生的出口。',
    match: '你不愛被框住、倔強又有韌性，越是困難的時候越能想出新的辦法。' }
];

/* ---------- 測驗題目：每個選項加分給 1–2 個面向 ---------- */
JOJO.QUIZ = [
  { q: '朋友被人欺負了，你的第一個反應是？', opts: [
    { t: '不管三七二十一，衝上去理論', w: { hot: 2, bond: 1 } },
    { t: '先冷靜觀察，找出對方的弱點', w: { cool: 2, wit: 1 } },
    { t: '設個小圈套，讓對方自己出糗', w: { wit: 2, free: 1 } },
    { t: '站到朋友身邊，陪他一起面對', w: { bond: 2, cool: 1 } } ] },
  { q: '難得的週末，你最想怎麼度過？', opts: [
    { t: '說走就走，來一場小旅行', w: { free: 2, hot: 1 } },
    { t: '把房間和收藏整理得一絲不苟', w: { cool: 2, wit: 1 } },
    { t: '約朋友吃飯聊天，熱熱鬧鬧', w: { bond: 2, hot: 1 } },
    { t: '窩在家裡研究或創作自己的東西', w: { wit: 2, free: 1 } } ] },
  { q: '小組報告時，你通常是哪一種人？', opts: [
    { t: '帶頭衝刺、帶動氣氛的人', w: { hot: 2, bond: 1 } },
    { t: '默默統整規劃的軍師', w: { wit: 2, cool: 1 } },
    { t: '照顧每個人感受的協調者', w: { bond: 2, cool: 1 } },
    { t: '只做自己最擅長的部分，品質不妥協', w: { free: 2, cool: 1 } } ] },
  { q: '遇到一個明顯打不贏的強敵，你會？', opts: [
    { t: '硬碰硬！輸人不輸陣', w: { hot: 2, free: 1 } },
    { t: '找出對方能力的破綻再動手', w: { wit: 2, cool: 1 } },
    { t: '叫夥伴一起上，不單打獨鬥', w: { bond: 2, hot: 1 } },
    { t: '保持低調，先避開再說', w: { cool: 2, free: 1 } } ] },
  { q: '下面哪一句最像你的信念？', opts: [
    { t: '做人要有骨氣，絕不低頭', w: { hot: 2, cool: 1 } },
    { t: '平靜安穩的生活，才是最大的幸福', w: { cool: 2, bond: 1 } },
    { t: '重要的人在哪裡，我就在哪裡', w: { bond: 2, hot: 1 } },
    { t: '我的夢想，只有我自己能決定', w: { free: 2, wit: 1 } } ] },
  { q: '有人嘲笑你最在意的小堅持（例如髮型），你會？', opts: [
    { t: '當場翻臉：「你再說一次！」', w: { hot: 2, free: 1 } },
    { t: '微笑記在心裡，之後再算帳', w: { cool: 2, wit: 1 } },
    { t: '找朋友吐槽，笑著化解', w: { bond: 2, free: 1 } },
    { t: '用幽默反將對方一軍', w: { wit: 2, free: 1 } } ] },
  { q: '意外撿到一筆錢，你會怎麼處理？', opts: [
    { t: '請大家吃一頓好的', w: { bond: 2, hot: 1 } },
    { t: '存起來，穩穩當當', w: { cool: 2, wit: 1 } },
    { t: '投資在自己的夢想上', w: { free: 2, hot: 1 } },
    { t: '想辦法讓它變成更多錢', w: { wit: 2, free: 1 } } ] },
  { q: '你覺得自己最強的地方是？', opts: [
    { t: '永不放棄的氣勢', w: { hot: 2, bond: 1 } },
    { t: '遇事不慌的沉著', w: { cool: 2, wit: 1 } },
    { t: '看透事情的小聰明', w: { wit: 2, cool: 1 } },
    { t: '對夥伴的信任與守護', w: { bond: 2, cool: 1 } } ] }
];

/* ---------- 地圖：東京與大阪 THE★JOJO WORLD ----------
   資料來源：BANDAI NAMCO Amusement 官方頁面。營業時間與體驗項目可能變動，請以官方公告為準。 */
JOJO.PLACES = [
  {
    id: 'tokyo', city: '東京', name: 'THE★JOJO WORLD TOKYO',
    lat: 35.6617, lng: 139.6985,
    address: '〒150-8377 東京都渋谷区宇田川町15番1号 渋谷PARCO 6F',
    hours: '10:00–21:00（依渋谷PARCO營業時間）',
    access: 'JR「渋谷」站步行約 5 分鐘',
    opened: '2025/7/24 開幕',
    theme: '主題：黃金精神。以歷代主角與冒險為中心。',
    highlights: ['入口處可以摸到「替身之箭」', '替身能力體驗與小遊戲', 'IGGY CAFE（伊奇咖啡）', '原創商品'],
    official: 'https://bandainamco-am.co.jp/official_shop/jojo/tokyo/'
  },
  {
    id: 'osaka', city: '大阪', name: 'THE★JOJO WORLD OSAKA',
    lat: 34.7041, lng: 135.4959,
    address: '〒530-8373 大阪府大阪市北区梅田3-1-1 ルクア サウス 10F',
    hours: '10:00–20:00（依 LUCUA 營業時間）',
    access: 'JR「大阪」站中央口步行約 1 分鐘',
    opened: '2026/12/4 開幕',
    theme: '主題：邪惡。與東京互為對照，由歷代反派主導的世界。',
    highlights: ['入口有 DIO 的雕像', '六面窗型螢幕播放各部反派', '「潛在邪惡研究所」反派診斷', '大阪限定 IGGY CAFE'],
    official: 'https://bandainamco-am.co.jp/official_shop/jojo/osaka/'
  }
];

/* ---------- 彩蛋圖鑑（提示故意寫得含蓄） ---------- */
JOJO.EGGS = [
  { id: 'harvest', name: '收成者出沒', hint: '頁面右下角，偶爾有一群小傢伙在搬運東西……', found: '你攔下了正在搬運金幣的小傢伙！' },
  { id: 'world',   name: 'ザ・ワールド', hint: '按下鍵盤上的 T，或點左下角的懷錶。', found: '時間暫停了！' },
  { id: 'ora',     name: '連打吶喊', hint: '在首頁的大星星上，用盡全力連續點擊。', found: '歐拉歐拉歐拉歐拉！' },
  { id: 'dio',     name: 'このDIOだ！', hint: '用電腦鍵盤，在頁面上依序打出那位吸血鬼的名字（三個字母，不要在輸入框裡打）。', found: '貴様、見ているなッ！' },
  { id: 'hair',    name: '千萬別碰的話題', hint: '到某位東方姓主角的卡片，點點他的「逆鱗」。', found: '你剛剛說我的髮型怎麼了？' },
  { id: 'arrow',   name: '替身之箭', hint: '有一支閃閃發光的箭矢，藏在頁面某處（提示：替身測驗那一區）。碰碰看？', found: '箭矢刺中了你，替身覺醒了！' },
  { id: 'zipper',  name: 'アリーヴェデルチ', hint: '頁面最底下，有一條拉鍊……', found: '拉鍊裡跑出一位熟悉的黑幫隊長！' },
  { id: 'tbc',     name: 'To Be Continued', hint: '一路捲到頁面最底。故事還沒結束。', found: '冒險還沒結束……' },
  { id: 'iggy',    name: '傲嬌的狗', hint: '有隻看起來很不爽的狗窩在常見問題那一區，去摸摸牠……小心一點。', found: '伊奇：哼。' },
  { id: 'prophecy',name: '預言成真', hint: '把底部的問卷送出去，看看有誰先說了你的下一句話。', found: '你的下一句話是「不客氣」。' }
];
