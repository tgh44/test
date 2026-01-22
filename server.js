const express = require('express');
const multer = require('multer');
const XLSX = require('xlsx');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const upload = multer({
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.xlsx' || ext === '.xls') {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files (.xlsx, .xls) are allowed'));
    }
  }
});

app.post('/upload', upload.single('excelFile'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const workbook = XLSX.readFile(req.file.path);
    const result = {
      fileName: req.file.originalname,
      sheets: []
    };

    workbook.SheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      result.sheets.push({
        name: sheetName,
        data: jsonData,
        rowCount: jsonData.length,
        columnCount: jsonData[0] ? jsonData[0].length : 0
      });
    });

    fs.unlinkSync(req.file.path);

    res.json(result);
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Error processing Excel file: ' + error.message });
  }
});

app.post('/process', express.json(), (req, res) => {
  try {
    const { sheetsData, extractionRules } = req.body;

    const processedData = [];

    // PLACEHOLDER: This is where data extraction logic will go
    // Currently just returns the raw data
    // User will specify extraction rules later

    res.json({
      success: true,
      processedData: sheetsData,
      message: 'Data extraction logic to be implemented based on your requirements'
    });
  } catch (error) {
    res.status(500).json({ error: 'Error processing data: ' + error.message });
  }
});

if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
