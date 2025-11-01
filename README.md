# Credit Card Statement Parser

A full-stack web application for parsing credit card statements from PDF files. Upload your statement, select your bank, and extract key information instantly.

## 🚀 Features

- **Multi-Bank Support** - Modular architecture for easy bank addition
- **Smart PDF Parsing** - Extracts statement date, card number, due date, and payment amounts
- **Modern UI** - Built with React, Tailwind CSS, and DaisyUI
- **File Upload** - Drag-and-drop or click to upload
- **Real-time Processing** - Fast server-side PDF parsing
- **Responsive Design** - Works on all devices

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

**Frontend:** React, Vite, Tailwind CSS, DaisyUI, Lucide Icons

**Backend:** Node.js, Express, Multer, pdf-parse, CORS

## 📦 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/AbhishekPal634/credit-card-statement-parser.git
   cd credit-card-statement-parser
   ```

2. **Install dependencies**

   ```bash
   # Backend
   cd server && npm install

   # Frontend
   cd ../client && npm install
   ```

3. **Configure environment** (optional - defaults work for local development)

   Backend (`server/.env`):

   ```env
   PORT=3000
   CLIENT_URL=http://localhost:5173
   ```

   Frontend (`client/.env`):

   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Run the application**

   ```bash
   # Terminal 1: Start backend
   cd server && npm start

   # Terminal 2: Start frontend
   cd client && npm run dev
   ```

5. **Open** `http://localhost:5173` in your browser

## 🎯 Usage

1. Select your bank from the dropdown
2. Upload your credit card statement PDF (drag-and-drop or browse)
3. Click "Parse Statement"
4. View extracted information

## 📡 API

### `POST /api/parse-statement`

**Request:** `multipart/form-data` with `file` (PDF) and `bank` (string)

**Response:**

```json
{
  "success": true,
  "parsed": {
    "provider": "Bank Name",
    "statement_date": "DD/MM/YYYY",
    "card_last4": "1234",
    "payment_due_date": "DD/MM/YYYY",
    "total_dues": "12,345.67",
    "minimum_amount_due": "1,234.56"
  }
}
```

See `server/README.md` for complete API documentation.

## 🔧 Adding New Banks

### 1. Create Parser

`server/src/parsers/yourBankParser.js`:

```javascript
export function parseYourBankStatement(text) {
  // Extract fields using regex
  return {
    provider: "Your Bank",
    statement_date,
    card_last4,
    payment_due_date,
    total_dues,
    minimum_amount_due,
  };
}

export function isYourBankStatement(text) {
  return /YOUR\s+BANK/i.test(text);
}
```

### 2. Register Parser

`server/src/parsers/index.js`:

```javascript
import {
  parseYourBankStatement,
  isYourBankStatement,
} from "./yourBankParser.js";

export const SUPPORTED_BANKS = {
  "Your Bank": {
    parser: parseYourBankStatement,
    validator: isYourBankStatement,
  },
  // ... other banks
};
```

### 3. Update Frontend

`client/src/components/UploadCard.jsx`:

```javascript
const BANKS = ["HDFC Bank", "Your Bank" /* ... */];
```

Done! The new bank is now supported.

## 🏗️ Project Structure

```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   └── App.jsx
│   └── package.json
├── server/          # Express backend
│   ├── src/
│   │   ├── parsers/      # Bank-specific parsers
│   │   ├── middleware/   # File upload
│   │   ├── routes/       # API endpoints
│   │   └── index.js
│   └── package.json
└── sample_statements/
```

## 🔒 Security

- Files deleted after processing
- 10MB max file size
- PDF-only uploads
- CORS configured
- No data persistence

## 🐛 Troubleshooting

**Port in use:** Change `PORT` in `server/.env`

**CORS errors:** Ensure `CLIENT_URL` matches frontend URL

**Parsing fails:** Check PDF is not encrypted and matches bank format

**Module errors:** Run `npm install` in both client and server directories

## 📚 Documentation

- `client/README.md` - Frontend details
- `server/README.md` - API documentation
- `sample_statements/` - Test files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your parser
4. Test with sample statements
5. Submit a pull request

## 📄 License

ISC
