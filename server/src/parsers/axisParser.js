/**
 * Axis Bank Credit Card Statement Parser
 * Extracts key information from Axis Bank credit card PDF statements
 */

/**
 * Parses Axis Bank statement text and extracts required fields
 * @param {string} text - Raw text extracted from PDF
 * @returns {Object} Parsed statement data with 6 fields
 */
export function parseAxisStatement(text) {
  try {
    // Clean up text - remove carriage returns and trim
    text = text.replace(/\r/g, "").trim();

    // Extract dates from PAYMENT SUMMARY table
    // Pattern: "17/10/2024 - 15/11/202405/12/202415/11/2024"
    // Format: [Statement Period Start] - [Statement Period End][Payment Due Date][Statement Date]
    // All dates are concatenated without spaces except after the hyphen
    const datesLineMatch = text.match(
      /(\d{2}\/\d{2}\/\d{4})\s*-\s*(\d{2}\/\d{2}\/\d{4})(\d{2}\/\d{2}\/\d{4})(\d{2}\/\d{2}\/\d{4})/
    );

    // Statement Date is the 4th date (last one)
    const statement_date = datesLineMatch ? datesLineMatch[4] : null;

    // Payment Due Date is the 3rd date
    const payment_due_date = datesLineMatch ? datesLineMatch[3] : null;

    // Extract Card Last 4 Digits
    // Pattern: "440006******9354" or "Card No:440006******9354"
    const cardNumberMatch = text.match(/\d{6}\*+(\d{4})/);
    const card_last4 = cardNumberMatch ? cardNumberMatch[1] : null;

    // Extract amounts from the line after dates
    // Pattern: "15,564.03   Dr1,320.00   Dr"
    // Total Payment Due is first, Minimum Payment Due is second
    const amountsMatch = text.match(
      /(\d{1,3}(?:,\d{3})*\.\d{2})\s+Dr(\d{1,3}(?:,\d{3})*\.\d{2})\s+Dr/
    );
    const total_dues = amountsMatch ? amountsMatch[1] : null;
    const minimum_amount_due = amountsMatch ? amountsMatch[2] : null;

    // Construct result object as per API specification
    const result = {
      provider: "Axis Bank",
      statement_date,
      card_last4,
      payment_due_date,
      total_dues,
      minimum_amount_due,
    };

    // Validate that at least some fields were extracted
    const extractedFields = Object.values(result).filter(
      (val) => val !== null && val !== "Axis Bank"
    );

    if (extractedFields.length === 0) {
      throw new Error("Unable to extract any data from the statement");
    }

    return result;
  } catch (error) {
    throw new Error(`Axis Parser Error: ${error.message}`);
  }
}

/**
 * Validates if the PDF appears to be an Axis Bank statement
 * @param {string} text - Raw text from PDF
 * @returns {boolean} True if text contains Axis identifiers
 */
export function isAxisStatement(text) {
  const axisIdentifiers = [
    /Axis\s+Bank/i,
    /axisbank\.com/i,
    /Flipkart\s+Axis\s+Bank/i,
  ];

  return axisIdentifiers.some((pattern) => pattern.test(text));
}
