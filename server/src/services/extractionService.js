const fs = require('fs');
// Use the lib entry-point to skip pdf-parse's test-file check at import time,
// which throws ENOENT when the package is installed normally.
const pdfParse = require('pdf-parse/lib/pdf-parse');

const extractFromPDF = async (filePath) => {
  const buffer = fs.readFileSync(filePath);
  const data   = await pdfParse(buffer);
  return data.text;
};

/**
 * Prepare a file for the AI service.
 * Returns { type: 'text', content: string }   — for PDFs
 *      or { type: 'image', content: { data: base64, mimeType } } — for images
 */
const prepareFileForExtraction = async (file) => {
  const { path: filePath, mimetype } = file;

  if (mimetype === 'application/pdf') {
    return { type: 'text', content: await extractFromPDF(filePath) };
  }

  const imageMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (imageMimes.includes(mimetype)) {
    const data = fs.readFileSync(filePath).toString('base64');
    return { type: 'image', content: { data, mimeType: mimetype } };
  }

  throw new Error(`Unsupported file type: ${mimetype}`);
};

module.exports = { prepareFileForExtraction };
