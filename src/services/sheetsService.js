// Google Sheets API Service
const SHEETS_API_URL =
  'https://script.google.com/macros/s/AKfycbzsm042hDM8QANDa-AX-ToOZop7NqFJULZaMgf0-oRBEWUwkQrewvGdBhbluxlGFK6Z/exec';

// Fungsi untuk mengirim data ke Google Sheets
export const sendToSheets = async (attendanceData) => {
  try {
    const response = await fetch(SHEETS_API_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'addAttendance',
        data: attendanceData,
      }),
    });

    return { success: true };
  } catch (error) {
    console.error('Error sending to Google Sheets:', error);
    return { success: false, error: error.message };
  }
};

// Fungsi untuk mengambil data dari Google Sheets
export const getFromSheets = async () => {
  try {
    const response = await fetch(`${SHEETS_API_URL}?action=getAttendance`, {
      method: 'GET',
      mode: 'cors',
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data: data.records || [] };
    }

    return { success: false, error: 'Failed to fetch data' };
  } catch (error) {
    console.error('Error fetching from Google Sheets:', error);
    return { success: false, error: error.message };
  }
};

// Fungsi untuk sinkronisasi data
export const syncWithSheets = async (localData) => {
  try {
    // Kirim semua data lokal ke sheets
    for (const record of localData) {
      await sendToSheets(record);
    }

    return { success: true };
  } catch (error) {
    console.error('Error syncing with Google Sheets:', error);
    return { success: false, error: error.message };
  }
};
