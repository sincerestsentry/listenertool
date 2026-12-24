const CSV_ID = '1hK_whtBmTVaL3tlXoQfa7m7VL7XARfTm'; // social listening / 1 - search
const FOLDER_ID = '13HCMsq0g9dgauPCROlVUEQLbaE9Hxs2N'; // social listening
const KEY = 'CHANGE-ME'; // pick your own passcode

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const req = JSON.parse(e.postData.contents);
    if (KEY === 'CHANGE-ME' || req.key !== KEY) return reply({ ok: false, error: 'Wrong or unset passcode' });
    lock.waitLock(20000);
    const file = DriveApp.getFileById(CSV_ID);
    const rows = Utilities.parseCsv(file.getBlob().getDataAsString('UTF-8'));
    const head = rows[0];
    ['Decision', 'Feedback'].forEach(function (n) { if (head.indexOf(n) < 0) head.push(n); });
    const url = head.indexOf('Video URL'), dec = head.indexOf('Decision'), fb = head.indexOf('Feedback');
    if (url < 0) throw new Error('No "Video URL" column');
    const idOf = function (u) { return String(u).split('/').pop(); };
    const seen = {};
    rows.slice(1).forEach(function (r) { seen[idOf(r[url])] = true; });
    let changed = false;

    // add videos from any new_results*.csv in the folder
    const folder = DriveApp.getFolderById(FOLDER_ID);
    const files = folder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      if (!/^new_results.*\.csv$/.test(f.getName())) continue;
      const add = Utilities.parseCsv(f.getBlob().getDataAsString('UTF-8'));
      const u = add[0].indexOf('Video URL');
      if (u < 0) continue;
      add.slice(1).forEach(function (a) {
        if (!a[u] || seen[idOf(a[u])]) return;
        const row = head.map(function (n) { const i = add[0].indexOf(n); return i < 0 ? '' : a[i]; });
        const no = head.indexOf('No.');
        if (no >= 0) row[no] = String(rows.length);
        rows.push(row);
        seen[idOf(a[u])] = true;
        changed = true;
      });
    }

    rows.slice(1).forEach(function (row) {
      while (row.length < head.length) row.push('');
      let c = (req.changes || {})[idOf(row[url])];
      if (c === undefined) return;
      if (typeof c === 'string') c = { d: c }; // older page
      if (['Accepted', 'Rejected', ''].indexOf(c.d) >= 0 && row[dec] !== c.d) { row[dec] = c.d; changed = true; }
      if (typeof c.f === 'string') {
        const text = /^[=+\-@]/.test(c.f) ? "'" + c.f : c.f; // never run as a formula
        if (row[fb] !== text) { row[fb] = text; changed = true; }
      }
    });
    if (changed) file.setContent(toCsv(rows));

    if (req.request) saveRequest(folder, String(req.request));

    const out = rows.slice(1).map(function (r) {
      const o = {};
      head.forEach(function (n, i) { o[n] = r[i] || ''; });
      return o;
    });
    const marks = {};
    out.forEach(function (o) { if (o.Decision) marks[idOf(o['Video URL'])] = o.Decision; });
    return reply({ ok: true, marks: marks, rows: out });
  } catch (err) {
    return reply({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}
function saveRequest(folder, text) {
  const it = folder.getFilesByName('search_requests.csv');
  const file = it.hasNext() ? it.next() : folder.createFile('search_requests.csv', 'Requested,Search request', 'text/csv');
  const safe = /^[=+\-@]/.test(text) ? "'" + text : text;
  file.setContent(file.getBlob().getDataAsString('UTF-8') + '\r\n' + toCsv([[new Date().toISOString(), safe]]));
}
function toCsv(rows) { return rows.map(function (r) { return r.map(quote).join(','); }).join('\r\n'); }
function quote(v) { return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
