/**
 * Parser Factory - Manages parsers for different banks
 * This module acts as a central registry for all bank-specific parsers
 */

import { parseHdfcStatement, isHdfcStatement } from "./hdfcParser.js";
import { parseIciciStatement, isIciciStatement } from "./iciciParser.js";
import { parseAxisStatement, isAxisStatement } from "./axisParser.js";

// Supported banks configuration
export const SUPPORTED_BANKS = {
  "HDFC Bank": {
    parser: parseHdfcStatement,
    validator: isHdfcStatement,
  },
  "ICICI Bank": {
    parser: parseIciciStatement,
    validator: isIciciStatement,
  },
  "State Bank of India": {
    parser: null, // To be implemented
    validator: null,
  },
  "Axis Bank": {
    parser: parseAxisStatement,
    validator: isAxisStatement,
  },
  "Kotak Mahindra Bank": {
    parser: null, // To be implemented
    validator: null,
  },
};

/**
 * Get parser function for a specific bank
 * @param {string} bankName - Name of the bank
 * @returns {Function|null} Parser function or null if not available
 */
export function getParser(bankName) {
  const bankConfig = SUPPORTED_BANKS[bankName];

  if (!bankConfig) {
    throw new Error(`Bank "${bankName}" is not supported`);
  }

  if (!bankConfig.parser) {
    throw new Error(`Parser for "${bankName}" is not yet implemented`);
  }

  return bankConfig.parser;
}

/**
 * Check if a bank is supported
 * @param {string} bankName - Name of the bank
 * @returns {boolean} True if bank is supported
 */
export function isBankSupported(bankName) {
  return bankName in SUPPORTED_BANKS;
}

/**
 * Check if parser is available for a bank
 * @param {string} bankName - Name of the bank
 * @returns {boolean} True if parser is implemented
 */
export function isParserAvailable(bankName) {
  const bankConfig = SUPPORTED_BANKS[bankName];
  return bankConfig && bankConfig.parser !== null;
}

/**
 * Get list of all supported banks
 * @returns {Array<string>} Array of bank names
 */
export function getSupportedBanks() {
  return Object.keys(SUPPORTED_BANKS);
}

/**
 * Get list of banks with available parsers
 * @returns {Array<string>} Array of bank names with implemented parsers
 */
export function getAvailableParsers() {
  return Object.entries(SUPPORTED_BANKS)
    .filter(([_, config]) => config.parser !== null)
    .map(([name, _]) => name);
}

/**
 * Auto-detect bank from statement text
 * @param {string} text - Raw text from PDF
 * @returns {string|null} Detected bank name or null
 */
export function detectBank(text) {
  for (const [bankName, config] of Object.entries(SUPPORTED_BANKS)) {
    if (config.validator && config.validator(text)) {
      return bankName;
    }
  }
  return null;
}
