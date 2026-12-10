/**
 * Twelve minute test: results backend.
 * Paste this into Extensions > Apps Script of a new Google Sheet.
 * Set a Script Property named ADMIN_KEY (Project Settings > Script Properties)
 * to the passcode you will type on admin.html. Then Deploy > New deployment >
 * Web app, Execute as: Me, Who has access: Anyone.
 */
const SHEET_NAME = 'Results';
const HEADERS = ['Timestamp', 'Name', 'Score', 'Attempted', 'Seconds used', 'Form', 'Marks', 'Answers', 'Submission id', 'Flags', 'Seconds per question'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const name = String(d.name || '').trim().slice(0, 80);
    if (!name) return json_({ ok: false, error: 'missing name' });
    const sid = String(d.sid || '').slice(0, 64);
    const sh = sheet_();
    const last = sh.getLastRow();
    if (sid && last > 1) {
      const start = Math.max(2, last - 99);
      const ids = sh.getRange(start, 9, last - start + 1, 1).getValues().map(r => r[0]);
      if (ids.indexOf(sid) !== -1) return json_({ ok: true, duplicate: true });
    }
    sh.appendRow([
      new Date(),
      name,
      clampNum_(d.score, 0, 50),
      clampNum_(d.attempted, 0, 50),
      clampNum_(d.used, 0, 3600),
      String(d.form || '').slice(0, 600),
      String(d.marks || '').slice(0, 60),
      String(d.answers || '').slice(0, 2000),
      sid,
      String(d.flags || '').slice(0, 1000),
      String(d.times || '').slice(0, 400)
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  const given = (e && e.parameter && e.parameter.key) || '';
  if (!key || given !== key) return json_({ ok: false, error: 'unauthorized' });
  const values = sheet_().getDataRange().getValues();
  values.shift();
  const rows = values.map(r => ({
    ts: new Date(r[0]).getTime(),
    name: r[1], score: r[2], attempted: r[3], used: r[4],
    form: r[5], marks: r[6], answers: r[7]
  }));
  return json_({ ok: true, rows: rows });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function clampNum_(v, lo, hi) {
  const n = Number(v);
  if (!isFinite(n)) return 0;
  return Math.max(lo, Math.min(hi, n));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
