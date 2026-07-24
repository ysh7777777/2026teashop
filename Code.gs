/** Google Apps Script：部署為網頁應用程式，訂單寫入指定試算表。 */
const SPREADSHEET_ID = '1De67WqIjViOBL4cIm-Fo1pqIakCoq-RtWkBWJ6pXGfE';
const SHEET_NAME = '訂單';
const HEADERS = ['時間','姓名','飲料','尺寸','飲品','甜度','冰量','備註','價格'];
function setupSheet() {
  const book = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1); sheet.autoResizeColumns(1, HEADERS.length);
}
function doPost(e) {
  setupSheet();
  const data = JSON.parse(e.postData.contents || '{}');
  SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME).appendRow([new Date(),data.name||'',data.drink||'',data.size||'',data.temperature||'',data.sugar||'',data.ice||'',data.note||'',data.price||0]);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return ContentService.createTextOutput('Tea order service is running.'); }
