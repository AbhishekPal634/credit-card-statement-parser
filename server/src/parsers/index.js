/**
 * Parser Factory - Manages parsers for different banks
 * This module acts as a central registry for all bank-specific parsers
 */

import { parseHdfcStatement, isHdfcStatement } from "./hdfcParser.js";
import { parseIciciStatement, isIciciStatement } from "./iciciParser.js";
import { parseAxisStatement, isAxisStatement } from "./axisParser.js";
import { parseSbiStatement, isSbiStatement } from "./sbiParser.js";
import { parseKotakStatement, isKotakStatement } from "./kotakParser.js";

// Supported banks configuration
const SUPPORTED_BANKS = {
  hdfc: {
    name: "HDFC Bank",
    parser: parseHdfcStatement,
    detector: isHdfcStatement,
  },
  icici: {
    name: "ICICI Bank",
    parser: parseIciciStatement,
    detector: isIciciStatement,
  },
  axis: {
    name: "Axis Bank",
    parser: parseAxisStatement,
    detector: isAxisStatement,
  },
  sbi: {
    name: "State Bank of India",
    parser: parseSbiStatement,
    detector: isSbiStatement,
  },
  kotak: {
    name: "Kotak Mahindra Bank",
    parser: parseKotakStatement,
    detector: isKotakStatement,
  },
};

/**
 * Normalize bank name to internal key
 * Accepts either the short key (hdfc) or full name (HDFC Bank)
 * @param {string} bankName - Bank name or key
 * @returns {string|null} Normalized bank key or null if not found
 */
function normalizeBankName(bankName) {
  // If it's already a valid key, return it
  if (bankName in SUPPORTED_BANKS) {
    return bankName;
  }

  // Try to match by full name (case-insensitive)
  const lowerName = bankName.toLowerCase();
  for (const [key, config] of Object.entries(SUPPORTED_BANKS)) {
    if (config.name.toLowerCase() === lowerName) {
      return key;
    }
  }

  return null;
}

/**
 * Get parser function for a specific bank
 * @param {string} bankName - Name of the bank (key or full name)
 * @returns {Function|null} Parser function or null if not available
 */
export function getParser(bankName) {
  const normalizedName = normalizeBankName(bankName);
  const bankConfig = SUPPORTED_BANKS[normalizedName];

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
 * @param {string} bankName - Name of the bank (key or full name)
 * @returns {boolean} True if bank is supported
 */
export function isBankSupported(bankName) {
  return normalizeBankName(bankName) !== null;
}

/**
 * Check if parser is available for a bank
 * @param {string} bankName - Name of the bank (key or full name)
 * @returns {boolean} True if parser is implemented
 */
export function isParserAvailable(bankName) {
  const normalizedName = normalizeBankName(bankName);
  const bankConfig = SUPPORTED_BANKS[normalizedName];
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
