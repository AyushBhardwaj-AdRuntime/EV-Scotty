/**
 * ============================================================
 *  TREVON EV — Google Apps Script (v3 — Bulletproof)
 *  Saves form submissions from website into this Google Sheet
 * ============================================================
 *
 *  HOW TO SET UP / REDEPLOY:
 *  ─────────────────────────
 *  1. Open your Google Sheet → Extensions → Apps Script
 *
 *  2. Delete ALL existing code → Paste THIS entire file
 *
 *  3. Click Save (💾)
 *
 *  4. Click Deploy → Manage Deployments → click ✏️ (Edit)
 *     → Version: "New Version"
 *     → Click Deploy
 *
 *     ▸ If first time: Deploy → New Deployment
 *       - Type: Web App
 *       - Execute as: Me
 *       - Who has access: Anyone
 *       - Click Deploy → Authorize when prompted
 *
 *  5. TEST: Open the Web App URL in browser → you should see:
 *     {"status":"Trevon EV Sheets Webhook is running ✅"}
 *
 *  6. If test works, submit a form from the website!
 * ============================================================
 */

const SHEET_NAMES = {
  contact: "Contact Inquiries",
  dealership: "Dealership Applications",
};

const CONTACT_HEADERS = [
  "Timestamp", "Name", "Phone", "Email", "Message"
];

const DEALERSHIP_HEADERS = [
  "Timestamp", "Full Name", "Phone Number", "Email Address",
  "City / Town", "State", "Investment Capacity", "Experience", "Message"
];

// ── Create sheets with headers if they don't exist ───────────
function ensureSheet(sheetName, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);

    // Style the header row
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground("#0A0C10");
    headerRange.setFontColor("#FFFFFF");
    headerRange.setFontWeight("bold");
    headerRange.setFontSize(11);
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, headers.length);
  }

  return sheet;
}

// ── Parse incoming data (handles all methods) ─────────────────
function parsePayload(e) {
  // Try 1: Raw JSON body (from sendBeacon / fetch with text/plain)
  if (e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      // Not raw JSON, check if it's URL-encoded
    }
  }

  // Try 2: URL-encoded form with "payload" field (from hidden form POST)
  if (e.parameter && e.parameter.payload) {
    try {
      return JSON.parse(e.parameter.payload);
    } catch (err) {
      // Invalid JSON in payload param
    }
  }

  // Try 3: URL-encoded form fields directly (from standard form POST)
  if (e.parameter && (e.parameter.name || e.parameter.fullName || e.parameter.formType)) {
    return e.parameter;
  }

  return null;
}

// ── Main POST handler ─────────────────────────────────────────
function doPost(e) {
  try {
    var data = parsePayload(e);

    if (!data) {
      // Log what we received for debugging
      console.log("RAW postData:", e.postData ? e.postData.contents : "none");
      console.log("Parameters:", JSON.stringify(e.parameter));
      throw new Error("Could not parse form data");
    }

    var formType = data.formType || "contact";
    var timestamp = data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    if (formType === "contact") {
      var sheet = ensureSheet(SHEET_NAMES.contact, CONTACT_HEADERS);
      sheet.appendRow([
        timestamp,
        data.name || "",
        data.phone || "",
        data.email || "",
        data.message || "",
      ]);
    } else if (formType === "dealership") {
      var sheet = ensureSheet(SHEET_NAMES.dealership, DEALERSHIP_HEADERS);
      sheet.appendRow([
        timestamp,
        data.fullName || "",
        data.phone || "",
        data.email || "",
        data.city || "",
        data.state || "",
        data.investment || "",
        data.experience || "",
        data.message || "",
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    console.error("ERROR:", err.message, err.stack);
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ── GET handler — open URL in browser to test ─────────────────
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "Trevon EV Sheets Webhook is running ✅" }))
    .setMimeType(ContentService.MimeType.JSON);
}
