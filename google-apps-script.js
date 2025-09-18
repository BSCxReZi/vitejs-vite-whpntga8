// Google Apps Script untuk Google Sheets
// Paste kode ini di Google Apps Script (script.google.com)

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    if (data.action === 'addAttendance') {
      const record = data.data;

      // Tambahkan header jika sheet kosong
      if (sheet.getLastRow() === 0) {
        sheet
          .getRange(1, 1, 1, 5)
          .setValues([['ID', 'Nama', 'Tanggal', 'Status', 'Waktu']]);
      }

      // Tambahkan data baru
      sheet.appendRow([
        record.id,
        record.name,
        record.date,
        record.status,
        record.timestamp || new Date().toLocaleString('id-ID'),
      ]);

      return ContentService.createTextOutput(
        JSON.stringify({ success: true })
      ).setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();

    if (e.parameter.action === 'getAttendance') {
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      const records = data.slice(1).map((row) => {
        const record = {};
        headers.forEach((header, index) => {
          record[header.toLowerCase()] = row[index];
        });
        return record;
      });

      return ContentService.createTextOutput(
        JSON.stringify({ success: true, records: records })
      ).setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
