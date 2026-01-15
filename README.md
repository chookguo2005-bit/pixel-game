# Pixel Art Quiz Game (像素風問答遊戲)

這是一個基於 React + Vite 開發的像素風格問答遊戲，後端使用 Google Apps Script (GAS) 連結 Google Sheets 作為資料庫。
[Live Demo](https://github.com/Start-Your-Project) (請替換為您的 GitHub Pages 連結)

## 🎮 專案功能
- **像素風格 UI**: 懷舊街機風格設計
- **動態角色**: 根據 ID 或題目自動生成的 Pixel Art 頭像
- **Google Sheets 整合**: 題目管理與成績紀錄皆在 Google Sheets 完成

## 🚀 部署到 GitHub Pages (Deployment)

本專案已設定好 GitHub Actions，只需簡單設定即可自動部署。

1. **建立 GitHub Repository**: 將此專案推送到 GitHub。
2. **設定 Secrets**:
   在 GitHub 專案頁面中，前往 **Settings > Secrets and variables > Actions > New repository secret**，依序新增以下變數 (內容請參考 `.env` 或 `.env.example`)：
   - `VITE_GOOGLE_APP_SCRIPT_URL`: 您的 GAS 網頁應用程式網址
   - `VITE_PASS_THRESHOLD`: (選填) 通科門檻，預設 3
   - `VITE_QUESTION_COUNT`: (選填) 題目數量，預設 5

3. **觸發部署**:
   當您 Push 程式碼到 `main` 分支時，GitHub Actions 會自動開始打包並部署。
   - 部署完成後，請到 **Settings > Pages** 確定 Source 設為 `gh-pages` branch。
   - 您的網站將可在 `https://<您的帳號>.github.io/<專案名稱>/` 瀏覽。

## 📦 本地安裝與執行 (Local Development)

1. **安裝依賴**
   \`\`\`bash
   npm install
   \`\`\`

2. **啟動開發伺服器**
   \`\`\`bash
   npm run dev
   \`\`\`
   開啟瀏覽器訪問顯示的 URL (例如: http://localhost:5173)

## 📊 Google Sheets 設定 (Database Setup)

請在您的 Google Drive 建立一個新的試算表 (Google Sheet)，並建立以下兩個工作表 (Sheets)：

### 1. 工作表名稱：`題目`
請依照以下順序設定第一列的標題（Header）：
| A欄 | B欄 | C欄 | D欄 | E欄 | F欄 | G欄 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ID | 題目 | A | B | C | D | 解答 |

### 2. 工作表名稱：`回答`
請依照以下順序設定第一列的標題（Header）：
| A欄 | B欄 | C欄 | D欄 | E欄 | F欄 | G欄 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ID | 闖關次數 | 總分 | 最高分 | 第一次通關分數 | 花了幾次通關 | 最近遊玩時間 |

---

## ⚙️ Google Apps Script 設定 (Backend Setup)

1. 在您的 Google Sheet 中，點選上方選單的 **擴充功能 (Extensions) > Apps Script**。
2. 將專案中的 `src/docs/GoogleAppsScript.js` 內容完整複製並貼上到 Apps Script 的編輯器 (`Code.gs`) 中。
3. 點選 **部署 (Deploy) > 新增部署 (New deployment)**。
4. 點選齒輪圖示，選擇 **網頁應用程式 (Web App)**。
    - **執行身份 (Execute as)**: `我 (Me)`
    - **誰可以存取 (Who has access)**: `所有人 (Anyone)` **(重要！否則無法讀取)**
5. 點選 **部署**，複製生成的 **網頁應用程式網址 (Web App URL)**。
6. 回到本專案，複製 `.env` 檔案設定：
   \`\`\`env
   VITE_GOOGLE_APP_SCRIPT_URL=這裡貼上剛剛複製的網址
   \`\`\`

---

## 📝 測試題目：生成式 AI 基礎知識 (Test Data)

您可以直接複製下表內容貼到 Google Sheets 的 **`題目`** 工作表中 (從 A2 儲存格開始貼上)：

| ID | 題目 | A | B | C | D | 解答 |
|:---:|:---|:---|:---|:---|:---|:---:|
| 1 | 生成式 AI (Generative AI) 的主要特點是什麼？ | 只能分析現有數據 | 能夠創造新的內容 | 僅用於數學計算 | 無法理解自然語言 | B |
| 2 | 以下哪個模型屬於「大語言模型 (LLM)」？ | ResNet | GPT-4 | AlphaGo | YOLO | B |
| 3 | ChatGPT 是由哪家公司開發的？ | Google | Apple | OpenAI | Meta | C |
| 4 | 在生成圖像的 AI 中，"Prompt" 指的是什麼？ | 程式碼錯誤 | 用戶輸入的提示詞 | 生成圖片的速度 | 模型的權重 | B |
| 5 | 以下哪一種技術常用於生成逼真的圖片？ | Diffusion Model | Linear Regression | K-Means | SQL Injection | A |
| 6 | 什麼是「幻覺 (Hallucination)」在 AI 領域的意思？ | AI 產生自我意識 | AI 生成看似合理但錯誤的資訊 | AI 拒絕回答問題 | AI 運算速度變慢 | B |
| 7 | Transformer 架構最初是為了處理什麼任務而提出的？ | 圖像識別 | 語音合成 | 機器翻譯 (NLP) | 股票預測 | C |
| 8 | Midjourney 主要用於什麼用途？ | 編寫程式碼 | 生成圖像 | 翻譯語言 | 語音轉文字 | B |
| 9 | GitHub Copilot 通常用來協助使用者做什麼？ | 寫程式 (Coding) | 畫圖 | 剪輯影片 | 製作音樂 | A |
| 10 | 訓練一個基礎大模型 (Foundation Model) 通常需要什麼？ | 少量的數據 | 特定的規則 | 海量的數據與算力 | 一台家用電腦 | C |

---

## ⚠️ 常見問題
- **CORS 錯誤**: 請確認 GAS 部署時權限選如同為 `Anyone (所有人)`。
- **圖片載入失敗**: 請確認網路是否正常，Avatar 使用 DiceBear API。
