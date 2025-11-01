/**
 * Statement Routes
 * Handles API endpoints for credit card statement parsing
 */

import express from "express";
import fs from "fs";
import pdfParse from "pdf-parse";
import upload from "../middleware/uploadMiddleware.js";
import {
  getParser,
  isBankSupported,
  isParserAvailable,
  detectBank,
} from "../parsers/index.js";

const router = express.Router();

/**
 * POST /api/parse-statement
 * Parses uploaded credit card statement PDF
 *
 * Request:
 * - multipart/form-data
 * - file: PDF file
 * - bank: Bank name (string)
 *
 * Response:
 * {
 *   success: true,
 *   parsed: {
 *     provider: "HDFC Bank",
 *     statement_date: "23/10/2024",
 *     card_last4: "3388",
 *     payment_due_date: "12/11/2024",
 *     total_dues: "83,794.00",
 *     minimum_amount_due: "4,240.00"
 *   }
 * }
 */
router.post("/parse-statement", upload.single("file"), async (req, res) => {
  let filePath = null;

  try {
    // Validate file upload
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "No file uploaded. Please upload a PDF file.",
      });
    }

    filePath = req.file.path;

    // Validate bank parameter
    const bankName = req.body.bank;
    if (!bankName) {
      return res.status(400).json({
        success: false,
        error: "Bank name is required. Please select a bank.",
      });
    }

    // Check if bank is supported
    if (!isBankSupported(bankName)) {
      return res.status(400).json({
        success: false,
        error: `Bank "${bankName}" is not supported. Supported banks: HDFC Bank, ICICI Bank, State Bank of India, Axis Bank, Kotak Mahindra Bank.`,
      });
    }

    // Check if parser is available
    if (!isParserAvailable(bankName)) {
      return res.status(501).json({
        success: false,
        error: `Parser for "${bankName}" is not yet implemented. Currently only HDFC Bank is supported.`,
      });
    }

    // Read PDF file
    const dataBuffer = fs.readFileSync(filePath);

    // Parse PDF to extract text
    const pdfData = await pdfParse(dataBuffer);
    const extractedText = pdfData.text;

    // Optional: Auto-detect bank for validation
    const detectedBank = detectBank(extractedText);
    if (detectedBank && detectedBank !== bankName) {
      console.warn(
        `Warning: Selected bank "${bankName}" but detected "${detectedBank}"`
      );
      // You can choose to return an error or warning here
    }

    // Get appropriate parser
    const parser = getParser(bankName);

    // Parse statement
    const parsedData = parser(extractedText);

    // Validate parsed data
    if (!parsedData || Object.keys(parsedData).length === 0) {
      throw new Error("Failed to extract data from the statement");
    }

    // Return success response
    res.json({
      success: true,
      parsed: parsedData,
    });
  } catch (error) {
    console.error("Parse statement error:", error);

    // Determine appropriate status code
    let statusCode = 500;
    if (error.message.includes("not supported")) {
      statusCode = 400;
    } else if (error.message.includes("not yet implemented")) {
      statusCode = 501;
    } else if (error.message.includes("Invalid file")) {
      statusCode = 400;
    }

    res.status(statusCode).json({
      success: false,
      error: error.message || "Failed to parse PDF statement",
    });
  } finally {
    // Cleanup: Delete uploaded file
    if (filePath && fs.existsSync(filePath)) {
      fs.unlink(filePath, (err) => {
        if (err) {
          console.error("Error deleting file:", err);
        }
      });
    }
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Credit Card Parser API is running",
    timestamp: new Date().toISOString(),
  });
});

export default router;
