# Excel Multi-Tab Uploader

A web application for uploading and processing Excel files with multiple tabs. This application allows you to upload Excel files, view data from all tabs, and extract specific data based on custom rules.

## Features

- Upload Excel files (.xlsx, .xls)
- Parse multiple tabs/sheets
- Display data in an interactive table
- Switch between different sheets
- View file and sheet statistics
- Drag-and-drop file upload support
- Placeholder for custom data extraction rules (to be specified)

## Technology Stack

- **Backend:** Node.js with Express
- **Excel Parsing:** xlsx (SheetJS)
- **File Upload:** Multer
- **Frontend:** HTML, CSS, JavaScript

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Click the upload area or drag and drop an Excel file
3. Click "Upload & Parse" to process the file
4. View the file information and available sheets
5. Click on different sheet tabs to view their data
6. Data will be displayed in a table format

## Data Extraction

The data extraction logic is currently a placeholder. You can specify your extraction rules, and they will be implemented in the `/process` endpoint in `server.js`.

### To Implement Custom Extraction:

Edit the `/process` endpoint in `server.js` (around line 47) to add your specific data extraction logic based on your requirements.

## Project Structure

```
excel-multi-tab-uploader/
├── server.js              # Express server and API endpoints
├── package.json           # Project dependencies
├── public/                # Frontend files
│   ├── index.html        # Main HTML page
│   ├── styles.css        # Styling
│   └── app.js            # Frontend JavaScript
├── uploads/              # Temporary file upload directory (auto-created)
├── .gitignore            # Git ignore rules
├── README.md             # This file
└── CLAUDE.md             # AI assistant guide
```

## API Endpoints

### POST /upload
Uploads and parses an Excel file.

**Request:** multipart/form-data with `excelFile` field

**Response:**
```json
{
  "fileName": "example.xlsx",
  "sheets": [
    {
      "name": "Sheet1",
      "data": [[...], [...]],
      "rowCount": 100,
      "columnCount": 10
    }
  ]
}
```

### POST /process
Processes extracted data based on custom rules (to be implemented).

**Request:**
```json
{
  "sheetsData": [...],
  "extractionRules": {...}
}
```

## Next Steps

1. Specify your data extraction requirements
2. Implement custom extraction logic in the `/process` endpoint
3. Update the frontend to display processed results
4. Add tests for extraction logic
5. Add error handling for edge cases

## License

ISC
