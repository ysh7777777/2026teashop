/** Google Apps Script：綁定到「2026手搖飲點餐記錄」後部署為網頁應用程式。 */
const SHEET_NAME = '訂單';
const HEADERS = ['時間','姓名','飲料','尺寸','飲品','甜度','冰量','備註','價格'];
function setupSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME) || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1); sheet.autoResizeColumns(1, HEADERS.length);
}
function doPost(e) {
  setupSheet();
  const data = JSON.parse(e.postData.contents || '{}');
  SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME).appendRow([new Date(),data.name||'',data.drink||'',data.size||'',data.temperature||'',data.sugar||'',data.ice||'',data.note||'',data.price||0]);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return ContentService.createTextOutput('Tea order service is running.'); }
