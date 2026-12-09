/**
 * Google Apps Script Web App for Presidence One BKC NEX Lead Capture
 *
 * Sheet Columns (Row 1 Header):
 * 1. Date and Time
 * 2. Customer Name
 * 3. Mobile Number
 * 4. Enquiry Type
 * 5. Source
 * 6. Page URL
 * 7. Email (Optional)
 */

var SHEET_NAME = 'Leads';
var DUPLICATE_WINDOW_MINUTES = 10;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({
        status: 'error',
        message: 'Empty request payload.',
      });
    }

    var payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse({
        status: 'error',
        message: 'Invalid JSON request payload.',
      });
    }

    var name = String(payload.name || '').trim();
    var rawMobile = String(payload.mobile || '').replace(/[\s\-()]/g, '');
    var email = String(payload.email || '').trim();
    var enquiryType = String(payload.enquiryType || 'General Enquiry').trim();
    var source = String(payload.source || 'Website').trim();
    var pageUrl = String(payload.pageUrl || '').trim();

    if (name.length < 2) {
      return jsonResponse({
        status: 'error',
        message: 'Please provide a valid full name.',
      });
    }

    var normalizedMobile = normalizeIndianMobile(rawMobile);
    if (!normalizedMobile) {
      return jsonResponse({
        status: 'error',
        message: 'Please provide a valid 10-digit Indian mobile number.',
      });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({
        status: 'error',
        message: 'Please provide a valid email address or leave it blank.',
      });
    }

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    ensureHeaders(sheet);

    // Prevent accidental duplicate rows within DUPLICATE_WINDOW_MINUTES
    var now = new Date();
    if (isRecentDuplicate(sheet, normalizedMobile, enquiryType, now)) {
      return jsonResponse({
        status: 'duplicate',
        message: 'Your enquiry has already been recorded recently.',
        timestamp: Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss'),
      });
    }

    var formattedTime = Utilities.formatDate(
      now,
      Session.getScriptTimeZone(),
      'yyyy-MM-dd HH:mm:ss'
    );

    sheet.appendRow([
      formattedTime,
      name,
      normalizedMobile,
      enquiryType,
      source,
      pageUrl,
      email,
    ]);

    return jsonResponse({
      status: 'success',
      message: 'Lead saved successfully.',
      timestamp: formattedTime,
    });
  } catch (err) {
    return jsonResponse({
      status: 'error',
      message: 'Server error while saving enquiry: ' + err.message,
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (releaseErr) {
      // Lock already released
    }
  }
}

function doGet() {
  return jsonResponse({
    status: 'ok',
    service: 'Presidence One BKC NEX Lead Endpoint',
  });
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Date and Time',
      'Customer Name',
      'Mobile Number',
      'Enquiry Type',
      'Source',
      'Page URL',
      'Email',
    ]);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

function normalizeIndianMobile(raw) {
  var digits = raw;
  if (digits.indexOf('+91') === 0) {
    digits = digits.slice(3);
  } else if (digits.indexOf('91') === 0 && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.indexOf('0') === 0 && digits.length === 11) {
    digits = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(digits) ? digits : '';
}

function isRecentDuplicate(sheet, mobile, enquiryType, now) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;

  var startRow = Math.max(2, lastRow - 25);
  var numRows = lastRow - startRow + 1;
  var rows = sheet.getRange(startRow, 1, numRows, 4).getValues();
  var cutoffMs = DUPLICATE_WINDOW_MINUTES * 60 * 1000;

  for (var i = rows.length - 1; i >= 0; i--) {
    var rowDate = rows[i][0];
    var rowMobile = String(rows[i][2] || '').trim();
    var rowType = String(rows[i][3] || '').trim();

    if (rowMobile === mobile && rowType === enquiryType) {
      var parsedTime = rowDate instanceof Date ? rowDate.getTime() : Date.parse(String(rowDate));
      if (!isNaN(parsedTime) && now.getTime() - parsedTime <= cutoffMs) {
        return true;
      }
    }
  }
  return false;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
