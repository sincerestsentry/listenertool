const FOLDER_ID = '13HCMsq0g9dgauPCROlVUEQLbaE9Hxs2N'; // social listening folder
const KEY = 'CHANGE-ME'; // replace before deploying
const MAIN_CSV_NAME = 'main_search.csv';
const RESULT_PREFIX = 'main_search_results';
const HEADERS = ['No.','Category (search term)','Account','Followers','Video URL','Date posted (UTC)','Views','Likes','Comments','Shares','Reposts','Saves','Baseline avg views','View increase %','Engagement (likes+comments+shares)','Baseline avg engagement','Engagement increase %','Videos in baseline','Increase tier','Decision','Feedback'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const req = JSON.parse(e.postData.contents || '{}');
    if (KEY === 'CHANGE-ME' || req.key !== KEY) return reply({ ok:false, error:'Wrong or unset passcode' });
    lock.waitLock(20000);
    const folder = DriveApp.getFolderById(FOLDER_ID);
    const file = getMainCsv(folder);
    let rows = Utilities.parseCsv(file.getBlob().getDataAsString('UTF-8'));
    if (!rows.length) rows = [HEADERS.slice()];
    const head = rows[0];
    HEADERS.forEach(function(n) { if (head.indexOf(n) < 0) head.push(n); });
    const urlCol = head.indexOf('Video URL'), decisionCol = head.indexOf('Decision'), feedbackCol = head.indexOf('Feedback'), noCol = head.indexOf('No.');
    const seen = {};
    rows.slice(1).forEach(function(r) { if (r[urlCol]) seen[idOf(r[urlCol])] = true; });
    let changed = false;

    // Seed the standalone main-search CSV with the clips already shown on the page.
    (req.initialRows || []).forEach(function(r) {
      const videoUrl = r['Video URL'] || '';
      if (!videoUrl || seen[idOf(videoUrl)]) return;
      const newRow = head.map(function(name) { return r[name] || ''; });
      if (noCol >= 0) newRow[noCol] = String(rows.length);
      rows.push(newRow); seen[idOf(videoUrl)] = true; changed = true;
    });

    // Import crawler output files. The crawler saves its result as main_search_results*.csv in this folder.
    const files = folder.getFiles();
    while (files.hasNext()) {
      const source = files.next();
      if (!/^main_search_results.*\.csv$/i.test(source.getName()) || source.getId() === file.getId()) continue;
      const incoming = Utilities.parseCsv(source.getBlob().getDataAsString('UTF-8'));
      if (!incoming.length) continue;
      const sourceHead = incoming[0];
      const sourceUrl = sourceHead.indexOf('Video URL');
      if (sourceUrl < 0) continue;
      incoming.slice(1).forEach(function(r) {
        const videoUrl = r[sourceUrl] || '';
        if (!videoUrl || seen[idOf(videoUrl)]) return;
        const newRow = head.map(function(name) {
          const i = sourceHead.indexOf(name);
          return i < 0 ? '' : (r[i] || '');
        });
        if (noCol >= 0) newRow[noCol] = String(rows.length);
        rows.push(newRow);
        seen[idOf(videoUrl)] = true;
        changed = true;
      });
    }

    (rows.slice(1)).forEach(function(row) {
      while (row.length < head.length) row.push('');
      const edit = (req.changes || {})[idOf(row[urlCol])];
      if (edit === undefined) return;
      const value = typeof edit === 'string' ? { d:edit } : edit;
      if (['Accepted','Rejected',''].indexOf(value.d) >= 0 && row[decisionCol] !== value.d) {
        row[decisionCol] = value.d; changed = true;
      }
      if (typeof value.f === 'string') {
        const safe = /^[=+\-@]/.test(value.f) ? "'" + value.f : value.f;
        if (row[feedbackCol] !== safe) { row[feedbackCol] = safe; changed = true; }
      }
    });
    if (changed) file.setContent(toCsv(rows));
    if (req.request) saveRequest(folder, String(req.request));

    const out = rows.slice(1).map(function(r) {
      const o = {};
      head.forEach(function(name,i) { o[name] = r[i] || ''; });
      return o;
    });
    return reply({ ok:true, rows:out });
  } catch (err) {
    return reply({ ok:false, error:String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}
function getMainCsv(folder) {
  const found = folder.getFilesByName(MAIN_CSV_NAME);
  if (found.hasNext()) return found.next();
  return folder.createFile(MAIN_CSV_NAME, toCsv([HEADERS]), MimeType.CSV);
}
function saveRequest(folder, text) {
  const name = 'search_requests.csv';
  const repo = 'https://github.com/sincerestsentry/listenertool';
  const header = ['Requested (UTC)','Search request','Repository','Context file','Search page','Apps Script'];
  const found = folder.getFilesByName(name);
  const file = found.hasNext() ? found.next() : folder.createFile(name, toCsv([header]), MimeType.CSV);
  const rows = Utilities.parseCsv(file.getBlob().getDataAsString('UTF-8'));
  if (!rows.length) rows.push(header.slice());
  while (rows[0].length < header.length) rows[0].push(header[rows[0].length]);
  rows.slice(1).forEach(function(row) { while (row.length < header.length) row.push(''); });
  rows.push([new Date().toISOString(), /^[=+\-@]/.test(text) ? "'" + text : text, repo,
    repo + '/blob/main/context.md', repo + '/blob/main/main_search_page.html', repo + '/blob/main/Code_v2.gs']);
  file.setContent(toCsv(rows));
}
function idOf(value) { return String(value || '').split('/').pop().split('?')[0]; }
function toCsv(rows) { return rows.map(function(r) { return r.map(quote).join(','); }).join('\r\n'); }
function quote(value) { const s = String(value == null ? '' : value); return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s; }
function reply(value) { return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON); }
