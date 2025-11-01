/**
 * ICICI Bank Credit Card Statement Parser
 * Extracts key information from ICICI credit card PDF statements
 */

/**
 * Parses ICICI Bank statement text and extracts required fields
 * @param {string} text - Raw text extracted from PDF
 * @returns {Object} Parsed statement data with 6 fields
 */
export function parseIciciStatement(text) {
  try {
    // Clean up text - remove carriage returns and trim
    text = text.replace(/\r/g, "").trim();

    // Extract Statement Date
    // Pattern: "STATEMENT DATE\nJune 22, 2024"
    const statementDateMatch = text.match(
      /STATEMENT\s+DATE\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})/i
    );
    let statement_date = null;
    if (statementDateMatch) {
      // Convert "June 22, 2024" to "22/06/2024" format
      const dateStr = statementDateMatch[1];
      const date = new Date(dateStr);
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      statement_date = `${day}/${month}/${year}`;
    }

    // Extract Card Last 4 Digits
    // Pattern: "4375XXXXXXXX4006" or similar
    const cardNumberMatch = text.match(/\d{4}X+(\d{4})/);
    const card_last4 = cardNumberMatch ? cardNumberMatch[1] : null;

    // Extract Payment Due Date
    // Pattern: "PAYMENT DUE DATE\n     July 22, 2024"
    const dueDateMatch = text.match(
      /PAYMENT\s+DUE\s+DATE\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})/i
    );
    let payment_due_date = null;
    if (dueDateMatch) {
      // Convert "July 22, 2024" to "22/07/2024" format
      const dateStr = dueDateMatch[1];
      const date = new Date(dateStr);
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      payment_due_date = `${day}/${month}/${year}`;
    }

    // Extract Total Amount Due
    // Pattern: "Total Amount due\n`90,567.90"
    const totalDuesMatch = text.match(
      /Total\s+Amount\s+due\s+`([0-9,]+\.\d{2})/i
    );
    const total_dues = totalDuesMatch ? totalDuesMatch[1] : null;

    // Extract Minimum Amount Due
    // Pattern: "Minimum Amount due\n`11,810.00"
    const minimumDueMatch = text.match(
      /Minimum\s+Amount\s+due\s+`([0-9,]+\.\d{2})/i
    );
    const minimum_amount_due = minimumDueMatch ? minimumDueMatch[1] : null;

    // Construct result object as per API specification
    const result = {
      provider: "ICICI Bank",
      statement_date,
      card_last4,
      payment_due_date,
      total_dues,
      minimum_amount_due,
    };

    // Validate that at least some fields were extracted
    const extractedFields = Object.values(result).filter(
      (val) => val !== null && val !== "ICICI Bank"
    );

    if (extractedFields.length === 0) {
      throw new Error("Unable to extract any data from the statement");
    }

    return result;
  } catch (error) {
    throw new Error(`ICICI Parser Error: ${error.message}`);
  }
}

/**
 * Validates if the PDF appears to be an ICICI Bank statement
 * @param {string} text - Raw text from PDF
 * @returns {boolean} True if text contains ICICI identifiers
 */
export function isIciciStatement(text) {
  const iciciIdentifiers = [
    /ICICI\s+BANK/i,
    /icicibank\.com/i,
    /CREDIT\s+CARD\s+STATEMENT/i,
  ];

  return iciciIdentifiers.some((pattern) => pattern.test(text));
}
