let selectedFile = null;
let excelData = null;
let currentSheetIndex = 0;

const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const resultsSection = document.getElementById('resultsSection');
const fileInfo = document.getElementById('fileInfo');
const tabButtons = document.getElementById('tabButtons');
const dataTable = document.getElementById('dataTable');
const currentSheetName = document.getElementById('currentSheetName');
const dataStats = document.getElementById('dataStats');

uploadArea.addEventListener('click', () => fileInput.click());

uploadArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
  uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadArea.classList.remove('dragover');

  const files = e.dataTransfer.files;
  if (files.length > 0) {
    handleFileSelect(files[0]);
  }
});

fileInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) {
    handleFileSelect(e.target.files[0]);
  }
});

uploadBtn.addEventListener('click', uploadFile);

function handleFileSelect(file) {
  const validTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel'
  ];

  if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls)$/i)) {
    alert('Please select a valid Excel file (.xlsx or .xls)');
    return;
  }

  selectedFile = file;
  uploadBtn.disabled = false;

  const uploadText = uploadArea.querySelector('.upload-text');
  uploadText.textContent = `Selected: ${file.name}`;
  uploadText.style.color = '#667eea';
}

async function uploadFile() {
  if (!selectedFile) return;

  const formData = new FormData();
  formData.append('excelFile', selectedFile);

  try {
    uploadBtn.disabled = true;
    loadingSpinner.classList.remove('hidden');
    resultsSection.classList.add('hidden');

    const response = await fetch('/upload', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Upload failed');
    }

    excelData = await response.json();
    displayResults();

  } catch (error) {
    alert('Error: ' + error.message);
    console.error(error);
  } finally {
    loadingSpinner.classList.add('hidden');
    uploadBtn.disabled = false;
  }
}

function displayResults() {
  if (!excelData) return;

  fileInfo.innerHTML = `
    <p><strong>File Name:</strong> ${excelData.fileName}</p>
    <p><strong>Number of Sheets:</strong> ${excelData.sheets.length}</p>
    <p><strong>Sheets:</strong> ${excelData.sheets.map(s => s.name).join(', ')}</p>
  `;

  tabButtons.innerHTML = '';
  excelData.sheets.forEach((sheet, index) => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (index === 0 ? ' active' : '');
    btn.textContent = `${sheet.name} (${sheet.rowCount} rows)`;
    btn.addEventListener('click', () => switchSheet(index));
    tabButtons.appendChild(btn);
  });

  resultsSection.classList.remove('hidden');
  displaySheetData(0);
}

function switchSheet(index) {
  currentSheetIndex = index;

  const allTabs = document.querySelectorAll('.tab-btn');
  allTabs.forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
  });

  displaySheetData(index);
}

function displaySheetData(index) {
  const sheet = excelData.sheets[index];

  currentSheetName.textContent = `Sheet: ${sheet.name}`;
  dataStats.textContent = `${sheet.rowCount} rows × ${sheet.columnCount} columns`;

  if (sheet.data.length === 0) {
    dataTable.innerHTML = '<tr><td>No data in this sheet</td></tr>';
    return;
  }

  let html = '<thead><tr>';
  const headers = sheet.data[0];
  headers.forEach((header, i) => {
    html += `<th>${header || `Column ${i + 1}`}</th>`;
  });
  html += '</tr></thead><tbody>';

  for (let i = 1; i < sheet.data.length; i++) {
    html += '<tr>';
    const row = sheet.data[i];
    for (let j = 0; j < headers.length; j++) {
      html += `<td>${row[j] !== undefined && row[j] !== null ? row[j] : ''}</td>`;
    }
    html += '</tr>';
  }

  html += '</tbody>';
  dataTable.innerHTML = html;
}

window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => e.preventDefault());
