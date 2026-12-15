// Wedding RSVP backend. Paste into Extensions > Apps Script of the RSVP sheet.
var TAB = 'RSVPs', TZ = 'Asia/Kolkata', MIN_MS = 2500, MAX_PER_MIN = 40;
var BLESS = 'Blessings', BHEAD = ['Submitted', 'Name', 'Message'];
var HEAD = ['Submitted', 'Updated', 'Response ID', 'Name', 'Status', 'Wedding', 'Reception', 'Guests', 'Message'];
var STATUSES = ['Joyfully Accepts', 'Not Sure Yet', 'Sending Love From Afar'];

function setup() {
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SECRET')) p.setProperty('SECRET', Utilities.getUuid() + Utilities.getUuid());
  sheet_(); bless_();
}
function bless_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(BLESS);
  if (!sh) { sh = ss.insertSheet(BLESS); sh.appendRow(BHEAD); sh.setFrozenRows(1); }
  return sh;
}
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(TAB);
  if (!sh) {
    var first = ss.getSheets()[0];
    if (ss.getSheets().length === 1 && first.getLastRow() <= 1) { first.setName(TAB); sh = first; }
    else sh = ss.insertSheet(TAB);
    if (sh.getLastRow() === 0) sh.appendRow(HEAD);
    sh.setFrozenRows(1);
  }
  return sh;
}
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function token_(id) {
  var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  return Utilities.computeHmacSha256Signature(id, secret).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function now_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'); }
function findRow_(sh, id) {
  var ids = sh.getRange(2, 3, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (var i = 0; i < ids.length; i++) if (ids[i][0] === id) return i + 2;
  return 0;
}
function fields_(d) {
  var status = STATUSES.indexOf(d.status) >= 0 ? d.status : '';
  var g = Math.round(Number(d.guests)); if (!(g >= 0)) g = 1; if (g > 20) g = 20; if (status === STATUSES[0] && g < 1) g = 1;
  return { name: clean_(d.name, 80), status: status, wedding: d.wedding === 'Yes' ? 'Yes' : 'No', reception: d.reception === 'Yes' ? 'Yes' : 'No', guests: g, message: clean_(d.message, 400) };
}
function doGet() {
  var secret = !!PropertiesService.getScriptProperties().getProperty('SECRET'), sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
  return out_({ ok: true, service: 'rsvp', secret: secret, sheet: SpreadsheetApp.getActiveSpreadsheet().getName(), tab: TAB, ready: secret && !!sh });
}
function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'rejected' }); }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return out_({ ok: false, error: 'busy' });
  try {
    var sh = sheet_();
    if (d.action === 'blessing') {
      if (d.website) return out_({ ok: false, error: 'rejected' });
      if (!(Number(d.elapsedMs) >= MIN_MS)) return out_({ ok: false, error: 'too_fast' });
      var nm = clean_(d.name, 80), msg = clean_(d.message, 400); if (!nm || !msg) return out_({ ok: false, error: 'rejected' });
      var c2 = CacheService.getScriptCache(), k2 = 'n' + Math.floor(Date.now() / 60000), n2 = Number(c2.get(k2) || 0);
      if (n2 >= MAX_PER_MIN) return out_({ ok: false, error: 'busy' });
      c2.put(k2, String(n2 + 1), 120);
      bless_().appendRow([now_(), nm, msg]);
      return out_({ ok: true });
    }
    if (d.action === 'submit' || d.action === 'update') {
      if (d.website) return out_({ ok: false, error: 'rejected' });
      if (!(Number(d.elapsedMs) >= MIN_MS)) return out_({ ok: false, error: 'too_fast' });
      var f = fields_(d); if (!f.name || !f.status) return out_({ ok: false, error: 'rejected' });
      if (d.action === 'submit') {
        var cache = CacheService.getScriptCache(), key = 'n' + Math.floor(Date.now() / 60000), n = Number(cache.get(key) || 0);
        if (n >= MAX_PER_MIN) return out_({ ok: false, error: 'busy' });
        cache.put(key, String(n + 1), 120);
        var id = Utilities.getUuid().replace(/-/g, '').slice(0, 16);
        sh.appendRow([now_(), '', id, f.name, f.status, f.wedding, f.reception, f.guests, f.message]);
        return out_({ ok: true, id: id, token: token_(id) });
      }
      var r = findRow_(sh, String(d.id));
      if (!r) return out_({ ok: false, error: 'not_found' });
      if (token_(String(d.id)) !== d.token) return out_({ ok: false, error: 'forbidden' });
      sh.getRange(r, 2).setValue(now_()); sh.getRange(r, 4, 1, 6).setValues([[f.name, f.status, f.wedding, f.reception, f.guests, f.message]]);
      return out_({ ok: true, id: d.id, token: d.token });
    }
    if (d.action === 'get') {
      var row = findRow_(sh, String(d.id));
      if (!row) return out_({ ok: false, error: 'not_found' });
      if (token_(String(d.id)) !== d.token) return out_({ ok: false, error: 'forbidden' });
      var v = sh.getRange(row, 1, 1, 9).getValues()[0];
      return out_({ ok: true, name: v[3], status: v[4], wedding: v[5], reception: v[6], guests: v[7], message: String(v[8]).replace(/^'/, '') });
    }
    return out_({ ok: false, error: 'rejected' });
  } catch (err) { return out_({ ok: false, error: 'failed' }); }
  finally { lock.releaseLock(); }
}
