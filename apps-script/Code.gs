/**
 * Google Apps Script — nhận dữ liệu RSVP từ thiệp cưới và ghi vào Google Sheet.
 * Hướng dẫn cài đặt: xem README.md cùng thư mục.
 */
var SHEET_NAME = 'RSVP';
var HEADERS = ['Thời gian', 'Tên khách', 'Tham dự', 'Số người đi cùng', 'Lời chúc'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse(e.postData.contents);
    var name = String(data.name || '').trim().slice(0, 80);
    if (!name) return json_({ ok: false, error: 'missing name' });

    // chống gửi trùng (bấm nhiều lần): cùng tên + lựa chọn trong 2 phút
    var cache = CacheService.getScriptCache();
    var key = 'k' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, name + '|' + data.attend));
    if (cache.get(key)) return json_({ ok: true, duplicate: true });
    cache.put(key, '1', 120);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
      sheet.getRange('B:E').setNumberFormat('@'); // giữ dạng text (tránh 1/2 thành ngày)
    }
    sheet.appendRow([
      new Date(),
      clean_(name, 80),
      clean_(data.attend, 60),
      clean_(data.guests, 60),
      clean_(data.wish, 600)
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, service: 'wedding-rsvp' });
}

// Chặn "formula injection": ô bắt đầu bằng = + - @ sẽ bị Sheets hiểu là công thức.
function clean_(v, max) {
  var s = String(v == null ? '' : v).slice(0, max || 80);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
