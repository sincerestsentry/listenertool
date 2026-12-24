const CSV_ID = '1hK_whtBmTVaL3tlXoQfa7m7VL7XARfTm'; // social listening / 1 - search
const KEY = 'CHANGE-ME'; // pick your own passcode

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const req = JSON.parse(e.postData.contents);
    if (KEY === 'CHANGE-ME' || req.key !== KEY) return reply({ ok: false, error: 'Wrong or unset passcode' });
    lock.waitLock(20000);
    const file = DriveApp.getFileById(CSV_ID);
    const rows = Utilities.parseCsv(file.getBlob().getDataAsString('UTF-8'));
    const url = rows[0].indexOf('Video URL');
    if (url < 0) throw new Error('No "Video URL" column');
    let col = rows[0].indexOf('Decision');
    if (col < 0) col = rows[0].push('Decision') - 1;
    const marks = {};
    let changed = false;
    rows.slice(1).forEach(function (row) {
      while (row.length < rows[0].length) row.push('');
      const id = row[url].split('/').pop();
      const next = (req.changes || {})[id];
      if (['Accepted', 'Rejected', ''].indexOf(next) >= 0 && row[col] !== next) {
        row[col] = next;
        changed = true;
      }
      if (row[col]) marks[id] = row[col];
    });
    if (changed) file.setContent(rows.map(function (r) { return r.map(quote).join(','); }).join('\r\n'));
    return reply({ ok: true, marks: marks });
  } catch (err) {
    return reply({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}
function quote(v) { return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
