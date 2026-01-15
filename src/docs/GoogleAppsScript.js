/* 
  COPY THIS CODE TO YOUR GOOGLE APPS SCRIPT EDITOR 
  1. Go to your Google Sheet -> Extensions -> Apps Script
  2. Paste this code into Code.gs
  3. Deploy -> New Deployment -> Web App -> Everyone (anyone) as access entitlement
  4. Copy the URL and update VITE_GOOGLE_APP_SCRIPT_URL in .env
*/

const SPREADSHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();
const SHEET_QUESTIONS = '題目'; // Questions Sheet Name
const SHEET_ANSWERS = '回答'; // Answers Sheet Name

/* --------------------------------------------------------------------------------
   MAIN FUNCTIONS (Do NOT Run these directly in the editor, use Test functions below)
-------------------------------------------------------------------------------- */

function doGet(e) {
    // Guard against direct run in editor
    if (!e) {
        return ContentService.createTextOutput("Error: This function must be called as a Web App. Please run 'testDoGet' to debug in the editor.");
    }

    const count = e.parameter.count || 5;
    const action = e.parameter.action || 'getQuestions';

    if (action === 'getQuestions') {
        return ContentService.createTextOutput(JSON.stringify(getQuestions(count)))
            .setMimeType(ContentService.MimeType.JSON);
    }
}

function doPost(e) {
    if (!e) {
        return ContentService.createTextOutput("Error: No event object.");
    }

    // Handle cross-origin POST requests
    let data;
    try {
        data = JSON.parse(e.postData.contents);
    } catch (err) {
        return ContentService.createTextOutput(JSON.stringify({ error: 'Invalid JSON' })).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === 'submitScore') {
        const result = saveScore(data);
        return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
    }
}

/* --------------------------------------------------------------------------------
   HELPER FUNCTIONS
-------------------------------------------------------------------------------- */

function getQuestions(count) {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_QUESTIONS);
    if (!sheet) throw new Error("Sheet '題目' not found. Please create it.");

    const rows = sheet.getDataRange().getValues();
    if (rows.length < 2) return []; // Only header or empty

    // Remove header
    // Assuming header is row 0
    const dataRows = rows.slice(1);

    // Columns: 0:ID, 1:Question, 2:A, 3:B, 4:C, 5:D, 6:Answer
    const questions = dataRows.map((row, index) => ({
        id: row[0],
        question: row[1],
        options: [row[2], row[3], row[4], row[5]],
        answer: row[6]
    }));

    // Shuffle
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }

    return questions.slice(0, count);
}

function saveScore(data) {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_ANSWERS);
    if (!sheet) throw new Error("Sheet '回答' not found. Please create it.");

    const rows = sheet.getDataRange().getValues();

    let rowIndex = -1;
    // rows start from 0 (header=0). data starts index=1.
    for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === String(data.id)) {
            rowIndex = i + 1; // 1-based index
            break;
        }
    }

    const timestamp = new Date();

    if (rowIndex > 0) {
        // Update existing
        // We already have 'rows', can access by [rowIndex-1]
        const currentRow = rows[rowIndex - 1];

        let playCount = Number(currentRow[1]) + 1;
        let currentTotalScore = Number(currentRow[2]) + data.score;
        let maxScore = Math.max(Number(currentRow[3]), data.score);
        let firstPassScore = currentRow[4];
        let attemptsToPass = currentRow[5];

        if (data.passed && (firstPassScore === '' || firstPassScore === null)) {
            firstPassScore = data.score;
            attemptsToPass = playCount;
        }

        sheet.getRange(rowIndex, 2, 1, 6).setValues([[
            playCount,
            currentTotalScore,
            maxScore,
            firstPassScore,
            attemptsToPass === '' ? '' : attemptsToPass,
            timestamp
        ]]);

    } else {
        // Create new
        sheet.appendRow([
            data.id,
            1,
            data.score,
            data.score,
            data.passed ? data.score : '',
            data.passed ? 1 : '',
            timestamp
        ]);
    }

    return { success: true };
}

/* --------------------------------------------------------------------------------
   TEST FUNCTIONS - Run these in Editor to verify logic
-------------------------------------------------------------------------------- */

function testDoGet() {
    // Mock the event object
    const e = {
        parameter: {
            count: 3,
            action: 'getQuestions'
        }
    };

    const result = doGet(e);
    Logger.log("Test doGet Result: " + result.getContent());
}

function testDoPost() {
    const e = {
        postData: {
            contents: JSON.stringify({
                id: "TEST_PLAYER_GAS",
                score: 4,
                passed: true,
                action: 'submitScore'
            })
        }
    };

    const result = doPost(e);
    Logger.log("Test doPost Result: " + result.getContent());
}
