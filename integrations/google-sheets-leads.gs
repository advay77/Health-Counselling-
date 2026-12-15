/**
 * Aatrye Counselling: website enquiries -> Google Sheet.
 *
 * Paste this into the Apps Script editor of the leads Google Sheet
 * (Extensions -> Apps Script) and deploy it as a Web app. Setup steps are
 * in integrations/README.md.
 *
 * Every enquiry from the contact form becomes one new row. The "Status" and
 * "Notes" columns are left blank for the team to fill in by hand.
 */

var SHEET_NAME = 'Leads';

var HEADERS = [
  'Received (IST)',
  'Name',
  'Phone / WhatsApp',
  'Email',
  'Who is asking',
  'Counselling',
  'State of domicile',
  'Category',
  'NEET score',
  'All India Rank',
  'Seat preference',
  'Message',
  'Status',
  'Notes',
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Hidden spam trap on the form: real visitors never fill it.
    if (data.botcheck) return respond({ ok: true, skipped: true });

    var sheet = getSheet();
    var received = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MMM-yyyy hh:mm a');

    sheet.appendRow([
      received,
      clean(data['Name']),
      clean(data['Phone / WhatsApp']),
      clean(data['Email']),
      clean(data['Who is asking']),
      clean(data['Counselling']),
      clean(data['State of domicile']),
      clean(data['Category']),
      clean(data['NEET score']),
      clean(data['All India Rank']),
      clean(data['Seat preference']),
      clean(data['Message']),
      'New',
      '',
    ]);

    return respond({ ok: true });
  } catch (err) {
    return respond({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#0B2E2C').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    // Keep phone numbers and ranks as text so Sheets does not drop the +91 or reformat them.
    sheet.getRange('B:L').setNumberFormat('@');
  }
  return sheet;
}

// Store everything as plain text. A leading = + - @ would otherwise run as a formula.
function clean(value) {
  var text = value === undefined || value === null ? '' : String(value).slice(0, 2000);
  if (text === 'Not shared' || text === 'Not selected' || text === '—') return '';
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function respond(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
