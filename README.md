# Credit Card Statement Parser

A full-stack web application for parsing credit card statements from PDF files. Upload your statement, select your bank, and extract key information instantly.

## 🚀 Features

- **Multi-Bank Support** - Currently supports HDFC Bank, with architecture ready for more banks
- **Smart PDF Parsing** - Extracts statement date, card number, due date, and payment amounts
- **Modern UI** - Built with React, Tailwind CSS v4, and DaisyUI
- **File Upload** - Drag-and-drop or click to upload PDF files
- **Real-time Parsing** - Fast server-side PDF processing
- **Responsive Design** - Works on desktop, tablet, and mobile devices

## 📋 Supported Banks

| Bank                | Status         |
| ------------------- | -------------- |
| HDFC Bank           | ✅ Implemented |
| ICICI Bank          | ⏳ Coming Soon |
| State Bank of India | ⏳ Coming Soon |
| Axis Bank           | ⏳ Coming Soon |
| Kotak Mahindra Bank | ⏳ Coming Soon |

## 🏗️ Architecture

```
credit-card-statement-parser/
├── client/                      # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── UploadCard.jsx
│   │   │   └── ResultTable.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
├── server/                      # Node.js backend
│   ├── src/
│   │   ├── parsers/
│   │   │   ├── hdfcParser.js    # HDFC parser logic
│   │   │   └── index.js         # Parser factory
│   │   ├── middleware/
│   │   │   └── uploadMiddleware.js
│   │   ├── routes/
│   │   │   └── statementRoutes.js
│   │   └── index.js             # Main server
│   ├── uploads/                 # Temporary file storage
│   └── package.json
│
└── sample_statements/           # Test PDFs
    └── hdfc.pdf
```

## 🛠️ Tech Stack

### Frontend

- **React 19.1.1** - UI library
- **Vite 7.1.7** - Build tool and dev server
- **Tailwind CSS v4.1** - Utility-first CSS
- **DaisyUI 5.3** - Component library
- **Lucide React** - Icon library

### Backend

- **Node.js** - Runtime environment
- **Express.js 4.19** - Web framework
- **Multer 1.4.5** - File upload handling
- **pdf-parse 1.1.1** - PDF text extraction
- **CORS 2.8.5** - Cross-origin support

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### 1. Clone the Repository

```bash
git clone <repository-url>
cd credit-card-statement-parser
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

**Backend** (`server/.env`):

```env
PORT=3000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Frontend** (`client/.env`):

```env
VITE_API_URL=http://localhost:3000/api
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd server
npm start
# Server runs on http://localhost:3000
```

For development with auto-reload:

```bash
npm run dev
```

### Start Frontend

In a new terminal:

```bash
cd client
npm run dev
# Frontend runs on http://localhost:5173
```

### Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

## 🎯 How to Use

1. **Select Your Bank** - Choose from the dropdown (currently only HDFC Bank is functional)
2. **Upload Statement** - Drag and drop or click to browse for your PDF statement
3. **Parse** - Click the "Parse Statement" button
4. **View Results** - See extracted information displayed in a clean table

## 📡 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Endpoints

#### Parse Statement

```http
POST /api/parse-statement
Content-Type: multipart/form-data

Form Data:
- file: PDF file (max 10MB)
- bank: String (e.g., "HDFC Bank")
```

**Success Response (200):**

```json
{
  "success": true,
  "parsed": {
    "provider": "HDFC Bank",
    "statement_date": "23/10/2024",
    "card_last4": "3388",
    "payment_due_date": "12/11/2024",
    "total_dues": "83,794.00",
    "minimum_amount_due": "4,240.00"
  }
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Error message here"
}
```

#### Health Check

```http
GET /api/health
```

**Response:**

```json
{
  "success": true,
  "message": "Credit Card Parser API is running",
  "timestamp": "2024-10-24T13:17:34.000Z"
}
```

## 🔧 Adding New Bank Parsers

The system is designed for easy extension. To add a new bank:

### 1. Create Parser File

Create `server/src/parsers/newBankParser.js`:

```javascript
export function parseNewBankStatement(text) {
  // Extract fields using regex patterns
  const statement_date = text.match(/pattern/)?.[1] || null;
  // ... extract other fields

  return {
    provider: "New Bank Name",
    statement_date,
    card_last4,
    payment_due_date,
    total_dues,
    minimum_amount_due,
  };
}

export function isNewBankStatement(text) {
  return /NEW\s+BANK/i.test(text);
}
```

### 2. Register Parser

Update `server/src/parsers/index.js`:

```javascript
import { parseNewBankStatement, isNewBankStatement } from "./newBankParser.js";

export const SUPPORTED_BANKS = {
  // ... existing banks
  "New Bank Name": {
    parser: parseNewBankStatement,
    validator: isNewBankStatement,
  },
};
```

### 3. Update Frontend

Update `client/src/components/UploadCard.jsx`:

```javascript
const BANKS = [
  "HDFC Bank",
  "New Bank Name", // Add here
  // ... other banks
];
```

That's it! The new bank is now supported.

## 📝 Extracted Fields

The parser extracts these fields from each statement:

| Field                | Description               | Format     |
| -------------------- | ------------------------- | ---------- |
| `provider`           | Bank name                 | String     |
| `statement_date`     | Statement generation date | DD/MM/YYYY |
| `card_last4`         | Last 4 digits of card     | 4 digits   |
| `payment_due_date`   | Payment deadline          | DD/MM/YYYY |
| `total_dues`         | Total amount owed         | 12,345.67  |
| `minimum_amount_due` | Minimum payment required  | 1,234.56   |

## 🔒 Security Notes

- Files are stored temporarily and deleted after processing
- Max file size: 10MB
- Only PDF files accepted
- CORS configured for specific origin
- No data persistence (files not stored)

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -i :3000
kill -9 <PID>

# Or change port in server/.env
PORT=3001
```

### CORS Errors

Ensure `CLIENT_URL` in `server/.env` matches your frontend URL exactly:

```env
CLIENT_URL=http://localhost:5173
```

### PDF Parsing Fails

- Verify PDF is not password-protected or encrypted
- Check that the PDF format matches the expected structure
- Review regex patterns in the parser file

### Module Not Found Errors

```bash
# Backend
cd server && npm install

# Frontend
cd client && npm install
```

## 📚 Project Resources

- **Frontend README**: `client/README.md` - Frontend-specific documentation
- **Backend README**: `server/README.md` - API documentation
- **Sample Statements**: `sample_statements/` - Test PDF files

## 🎨 UI Features

- **Glassmorphism effects** - Modern, translucent design elements
- **Drag-and-drop upload** - Intuitive file selection
- **Loading states** - Visual feedback during processing
- **Error handling** - Clear error messages
- **Responsive layout** - Adapts to all screen sizes
- **Clean typography** - Google Fonts (Space Grotesk & Outfit)

## 🚦 Development Status

- ✅ Backend API structure
- ✅ HDFC Bank parser
- ✅ Frontend UI components
- ✅ File upload system
- ✅ Error handling
- ⏳ Additional bank parsers
- ⏳ Unit tests
- ⏳ Database integration
- ⏳ User authentication

## 🤝 Contributing

To contribute:

1. Fork the repository
2. Create a feature branch
3. Add your parser or feature
4. Test thoroughly with sample statements
5. Submit a pull request

## 📄 License

ISC

## 👨‍💻 Author

Abhishek

## 🙏 Acknowledgments

- pdf-parse library for PDF text extraction
- Tailwind CSS & DaisyUI for beautiful UI components
- Express.js for robust backend framework
