/**
 * Kotak Mahindra Bank Credit Card Statement Parser
 * Extracts key information from Kotak Bank credit card PDF statements
 */

/**
 * Parses Kotak statement text and extracts required fields
 * @param {string} text - Raw text extracted from PDF
 * @returns {Object} Parsed statement data with 6 fields
 */
export function parseKotakStatement(text) {
  try {
    // Clean up text
    text = text.replace(/\r/g, "").trim();

    // Extract Statement Date
    // Pattern: "StatementDate05-Feb-2025" (no space between label and date)
    // Format: DD-Mon-YYYY
    const statementDateMatch = text.match(
      /StatementDate(\d{2}-[A-Za-z]{3}-\d{4})/
    );

    let statement_date = null;
    if (statementDateMatch) {
      // Convert "05-Feb-2025" to "05/02/2025"
      statement_date = convertKotakDate(statementDateMatch[1]);
    }

    // Extract Card Last 4 Digits
    // Pattern: "PrimaryCardNumber4166XXXXXXXX7519"
    const cardNumberMatch = text.match(/PrimaryCardNumber\d{4}X+(\d{4})/);
    const card_last4 = cardNumberMatch ? cardNumberMatch[1] : null;

    // Extract Payment Due Date
    // Pattern: "Remembertopayby" followed by date or "Nopaymentrequired"
    // If there's an actual date, it would be in DD-Mon-YYYY format
    // If no payment required, we'll use "N/A" or the statement date
    const dueDateMatch = text.match(/Remembertopayby(\d{2}-[A-Za-z]{3}-\d{4})/);

    let payment_due_date = null;
    if (dueDateMatch) {
      payment_due_date = convertKotakDate(dueDateMatch[1]);
    } else if (
      text.includes("Nopaymentrequired") ||
      text.includes("No payment required")
    ) {
      // When no payment is required, set to N/A or same as statement date
      payment_due_date = "N/A";
    }

    // Extract Total Amount Due
    // Pattern: "TotalAmountDue(TAD)Rs.0.00"
    const totalDuesMatch = text.match(
      /TotalAmountDue\(TAD\)Rs\.([\d,]+\.\d{2})/
    );
    const total_dues = totalDuesMatch ? totalDuesMatch[1] : null;

    // Extract Minimum Amount Due
    // Pattern: "MinimumAmountDue(MAD)Rs.0.00"
    const minimumDueMatch = text.match(
      /MinimumAmountDue\(MAD\)Rs\.([\d,]+\.\d{2})/
    );
    const minimum_amount_due = minimumDueMatch ? minimumDueMatch[1] : null;

    // Construct result object
    const result = {
      provider: "Kotak Mahindra Bank",
      statement_date,
      card_last4,
      payment_due_date,
      total_dues,
      minimum_amount_due,
    };

    // Validate that at least some fields were extracted
    const extractedFields = Object.values(result).filter(
      (val) => val !== null && val !== "Kotak Mahindra Bank"
    );

    if (extractedFields.length === 0) {
      throw new Error("Unable to extract any data from the statement");
    }

    return result;
  } catch (error) {
    throw new Error(`Kotak Parser Error: ${error.message}`);
  }
}

/**
 * Converts Kotak date format "05-Feb-2025" to "05/02/2025"
 * @param {string} dateStr - Date string in format "DD-Mon-YYYY"
 * @returns {string} Date in DD/MM/YYYY format
 */
function convertKotakDate(dateStr) {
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

  // Parse "05-Feb-2025"
  const match = dateStr.match(/(\d{2})-([A-Za-z]{3})-(\d{4})/);
  if (match) {
    const day = match[1];
    const month = monthMap[match[2]];
    const year = match[3];
    return `${day}/${month}/${year}`;
  }

  return dateStr;
}

/**
 * Validates if the PDF appears to be a Kotak statement
 * @param {string} text - Raw text from PDF
 * @returns {boolean} True if text contains Kotak identifiers
 */
export function isKotakStatement(text) {
  const kotakIdentifiers = [
    /Kotak\s+Mahindra\s+Bank/i,
    /kotak\.com/i,
    /PrimaryCardNumber/i,
    /CustomerRelationshipNumber/i,
  ];

  return kotakIdentifiers.some((pattern) => pattern.test(text));
}
