# 凍蒜之路 Road to Tòng-suán

台灣選舉與執政模擬遊戲。從政治素人開始，加入政黨、無黨籍參選或自己創黨，從里長一路選到總統，然後真的要治理國家。繁體中文與英文雙語。

A bilingual Taiwanese election and governing simulator. Start as a nobody, join a party or found your own, climb from village chief to president, and then actually govern.

**線上玩 Play online:** https://akagi4230.github.io/don_swan_game_tw/

![標題畫面](docs/title.png)

![開票夜](docs/election-night.png)

## 內容

- 兩個起點：2026 九合一前夕，或 2027 年 1 月直奔 2028 總統大選
- 里長、鄉鎮市長、議員、縣市長、立委、不分區立委、總統
- 368 鄉鎮市區地圖，總統大選逐區計票
- 初選、連署、辯論會、罷免、立法院表決、預算與市政計畫
- 69 個國際、天災、新聞、地方與黨內事件，38 個成就
- 自動存檔、3 個手動存檔位，以及可以帶到別台裝置的存檔碼

## 在自己的電腦上玩 Run locally

不需要安裝或編譯。下載後用瀏覽器打開 `index.html` 就能玩。

No build step. Download the repository and open `index.html` in a browser.

## 程式結構

| 檔案 | 內容 |
| --- | --- |
| `js/data.js` | 政黨、縣市、官職、行動、法案、成就 |
| `js/events.js` | 隨機事件與新聞 |
| `js/engine.js` | 遊戲規則，不依賴瀏覽器畫面 |
| `js/save.js` | 存檔 |
| `js/art.js` | 人物造型與插圖 |
| `js/ui.js` | 畫面與操作 |
| `js/map.js` | 368 鄉鎮市區界線與得票資料 |

文字都以 `['中文', 'English']` 成對存放。要新增事件，在 `js/events.js` 照現有格式加一筆即可。

## 資料來源 Data and credits

- 鄉鎮市區界線：[taiwan-atlas](https://github.com/dkaoster/taiwan-atlas)（MIT，授權全文見 `licenses/`），原始資料為內政部開放資料。界線經過簡化。
- 2024 總統大選各鄉鎮市區得票：[Taiwan Election Results Database by Finjon Kiang](https://github.com/kiang/db.cec.gov.tw)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)），原始資料為中央選舉委員會。由村里資料加總，並換算為相對於全國平均的傾向。
- 2026 縣市長選舉結果：[數位時代](https://www.bnext.com.tw/article/93254/2026-taiwan-local-election-results)
- 各縣市選民組成為遊戲用的估計值，不是統計資料。

政黨為真實名稱，所有人物與事件皆為虛構，與真實人物無關。

Parties are real. Every person and event in the game is fictional.
