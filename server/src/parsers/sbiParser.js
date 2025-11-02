/**
 * State Bank of India (SBI) Credit Card Statement Parser
 * Extracts key information from SBI credit card PDF statements
 */

/**
 * Parses SBI statement text and extracts required fields
 * @param {string} text - Raw text extracted from PDF
 * @returns {Object} Parsed statement data with 6 fields
 */
export function parseSbiStatement(text) {
  try {
    // Clean up text
    text = text.replace(/\r/g, "").trim();

    // Extract all dates in format "DD Mon YYYY"
    const dateMatches = text.match(
      /\b(\d{2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4})\b/g
    );

    let statement_date = null;
    let payment_due_date = null;

    if (dateMatches && dateMatches.length >= 2) {
      // First full date is Statement Date, second is Payment Due Date
      statement_date = convertSbiDate(dateMatches[0]);
      payment_due_date = convertSbiDate(dateMatches[1]);
    }

    // Extract Card Last 4 Digits
    // Pattern: "XXXX XXXX XXXX XX73"
    const cardNumberMatch = text.match(/XXXX\s+XXXX\s+XXXX\s+XX(\d{2})/);
    const card_last4 = cardNumberMatch ? cardNumberMatch[1] : null;

    // Extract amounts - they appear in the order after the column headers
    // The structure has column labels first, then all the values appear together
    // Looking for pattern where we have two consecutive amounts
    // Pattern: Find amounts that are likely Total and Minimum (they're often the same or similar)
    const amountMatches = text.match(/\b(\d{1,3}(?:,\d{3})*\.\d{2})\b/g);

    let total_dues = null;
    let minimum_amount_due = null;

    if (amountMatches && amountMatches.length >= 2) {
      // Based on PDF analysis: amounts appear at positions
      // We need the first two amounts that appear after the labels
      // In sbi.pdf: 5,526.00 appears twice (Total and Minimum are same)
      total_dues = amountMatches[0];
      minimum_amount_due = amountMatches[1];
    }

    // Construct result object
    const result = {
      provider: "State Bank of India",
      statement_date,
      card_last4,
      payment_due_date,
      total_dues,
      minimum_amount_due,
    };

    // Validate that at least some fields were extracted
    const extractedFields = Object.values(result).filter(
      (val) => val !== null && val !== "State Bank of India"
    );

    if (extractedFields.length === 0) {
      throw new Error("Unable to extract any data from the statement");
    }

    return result;
  } catch (error) {
    throw new Error(`SBI Parser Error: ${error.message}`);
  }
}

/**
 * Converts SBI date format "08 Jan 2018" to "08/01/2018"
 * @param {string} dateStr - Date string in format "DD Mon YYYY"
 * @returns {string} Date in DD/MM/YYYY format
 */
function convertSbiDate(dateStr) {
  const monthMap = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };

  // Parse "08 Jan 2018"
  const match = dateStr.match(/(\d{2})\s+([A-Za-z]{3})\s+(\d{4})/);
  if (match) {
    const day = match[1];
    const month = monthMap[match[2]];
    const year = match[3];
    return `${day}/${month}/${year}`;
  }

  return dateStr;
}

/**
 * Validates if the PDF appears to be an SBI statement
 * @param {string} text - Raw text from PDF
 * @returns {boolean} True if text contains SBI identifiers
 */
export function isSbiStatement(text) {
  const sbiIdentifiers = [
    /SBI\s+Card/i,
    /State\s+Bank\s+of\s+India/i,
    /sbicard\.com/i,
    /GSTIN\s+of\s+SBI\s+Card/i,
  ];

  return sbiIdentifiers.some((pattern) => pattern.test(text));
}
