# JOJO 的奇妙冒險 粉絲站（第 1–6 部）

Bootstrap 5 + 原生 JavaScript，無需安裝、無需編譯。

## 在 VS Code 開啟
1. 解壓縮 `jojo-site.zip`。
2. VS Code → 檔案 → 開啟資料夾 → 選 `jojo-site`。
3. 安裝擴充功能 **Live Server**，對 `index.html` 按右鍵 → Open with Live Server。
   （直接雙擊 `index.html` 也能開。）
4. 字體（Google Fonts）與地圖圖磚（CARTO／OpenStreetMap）需要網路；離線時會自動使用系統字體，地圖旁的資訊卡仍可用。

## 資料夾
```
index.html        頁面結構
css/style.css     所有樣式（最上方有色彩說明）
js/data.js        ★ 所有內容資料（想改文字就改這裡）
js/ui.js          共用工具（提示、localStorage）
js/sections.js    導覽、六部曲、角色、問卷表單
js/quiz.js        替身測驗
js/map.js         地圖
js/eggs.js        彩蛋
vendor/           Bootstrap 5.3.3、Leaflet 1.9.4（本機版）
assets/img/       放你自己的圖片（見下）
```

## 放自己的圖片（選填）
圖片檔名對上就會自動顯示，沒有則顯示預設的波普藝術底圖。
- `assets/img/hero.png`：首頁主視覺
- `assets/img/characters/<id>.png`：jonathan、joseph、jotaro、josuke、giorno、jolyne（已放好，去背透明 PNG）
- `assets/img/harvest1.png` ~ `harvest5.png`：收成者（已放好）
- `assets/img/parts/part1.jpg` ~ `part6.jpg`：六部曲封面（已放好）
- `assets/img/eggs/`：箭矢、拉鍊、To Be Continued（已放好）
- `assets/img/stands/<id>.png`（或 .jpg）：star-platinum、the-world、hermit-purple、silver-chariot、magicians-red、hierophant-green、the-fool、crazy-diamond、heavens-door、killer-queen、gold-experience、sticky-fingers、stone-free（測驗結果頁顯示；目前已有 star-platinum、the-world、hermit-purple、hierophant-green、killer-queen，其餘請用去背 PNG 補上）

> 本站未內建原作角色圖，請只使用你有權使用的圖片。

## 配色：UI「60-30-10」（頁面上已不顯示色條，僅為設計依據）
| 比例 | 顏色 | 用在 |
|---|---|---|
| 60% | 墨紫 `#130b2b` | 背景 |
| 30% | 皇家紫 `#5b2bb8` | 卡片、面板 |
| 10% | 黃金 `#ffd23f` | 按鈕、重點 |

狀態色：成功 `#3ddc97`、錯誤 `#ff5c7a`、資訊 `#38d6e8`。改色請到 `css/style.css` 最上方 `:root`。

## 彩蛋（共 10 個，左下角「書本」按鈕可看進度）
1. **收成者**：約每分鐘一次，5 隻收成者排成一列走過畫面搬走右下角 ★ 硬幣，點牠們抓回來。
2. **ザ・ワールド**：按鍵盤 `T` 或左下角時鐘按鈕，時間暫停 5 秒。
3. **ORA 連打**：3 秒內連點首頁大星星 15 下。
4. **このDIOだ！**：用電腦鍵盤在頁面上打 D、I、O（不要在輸入框裡打）。
5. **髮型**：東方仗助卡片上的特徵標籤。
6. **替身之箭**：「替身測驗」區右上角有一支箭矢，點它。
   - **伊奇**：「常見問題」區右上角有一隻不爽的狗，點牠。
7. **拉鍊**：捲到頁尾，拉動黃色拉鍊的拉頭。
8. **To Be Continued**：一路捲到頁面最底。
9. **預言**：送出問卷成功後（喬瑟夫預言你的下一句話是「不客氣」）。

## 修改內容
- 部／角色／替身／測驗題／地點／彩蛋清單全在 `js/data.js`。
- 中文譯名採台灣常見用法，若與你的課程用語不同，直接在 `data.js` 改。
- 測驗分數：每題選項對應 5 個性格軸，與 13 個替身（第 3–6 部主角團與主要反派）做相似度比對。
- 替身六項屬性（A–E）在 `data.js` 每個替身的 `g`，依序是：破壞力、速度、射程距離、持久力、精密動作性、成長性。

## 資料來源與聲明
- 替身屬性：JoJo Wiki「Stand Stats」。
- 東京／大阪店資訊：BANDAI NAMCO Amusement 官方頁面（出發前請再確認）。
- 本站為非營利學習用粉絲作品，與原作者及出版社無關。《JOJO的奇妙冒險》著作權屬荒木飛呂彥／集英社。

## 測驗速查（每題選第幾個選項，題 1→8）
| 想測出 | 答案 |
|---|---|
| 白金之星 | 2 2 1 4 1 1 1 1 |
| 世界 | 3 4 4 1 2 2 2 1 |
| 隱者之紫 | 3 4 4 2 4 3 1 1 |
| 銀色戰車 | 3 2 4 3 3 1 1 1 |
| 紅色魔術師 | 2 3 3 2 2 2 1 2 |
| 綠色法皇 | 4 4 2 2 2 4 2 1 |
| 愚者 | 1 4 4 4 4 4 1 1 |
| 瘋狂鑽石 | 3 1 3 1 3 3 1 4 |
| 天堂之門 | 3 4 2 4 4 1 3 2 |
| 殺手皇后 | 2 2 2 4 4 1 2 3 |
| 黃金體驗 | 4 4 2 4 2 4 1 1 |
| 鋼鍊手指 | 2 3 3 3 2 2 1 1 |
| 石之自由 | 3 1 4 3 4 1 1 1 |

## 地圖沒出現時
- 地圖只使用 Google 地圖嵌入，需要網路。
- 建議用 VS Code 的 Live Server（http://127.0.0.1）開啟，比直接點兩下 index.html（file://）穩定。
- Gold Experience（黃金體驗）目前沒有替身圖，把圖存成 `assets/img/stands/gold-experience.png` 就會自動顯示。
