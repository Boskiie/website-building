import fs from 'fs';
import path from 'path';
import { glob } from 'glob';
import sharp from 'sharp';
import PDFDocument from 'pdfkit';

async function convertPngsToPdf() {
  // Find all PNG files
  const pngFiles = await glob('**/*.png', {
    cwd: process.cwd(),
    ignore: ['node_modules/**']
  });

  console.log(`Found ${pngFiles.length} PNG files. Starting conversion...`);

  for (const pngFile of pngFiles) {
    try {
      // Get image metadata to determine dimensions
      const metadata = await sharp(pngFile).metadata();
      const width = metadata.width;
      const height = metadata.height;

      // Create a new PDF document with dimensions matching the image
      const doc = new PDFDocument({
        size: [width, height],
        margin: 0
      });

      // Save the PDF with same name but .pdf extension
      const pdfFileName = pngFile.replace(/\.png$/i, '.pdf');
      const writeStream = fs.createWriteStream(pdfFileName);

      doc.pipe(writeStream);
      doc.image(pngFile, 0, 0, { width, height });
      doc.end();

      // Wait for the write stream to finish
      await new Promise((resolve, reject) => {
        writeStream.on('finish', resolve);
        writeStream.on('error', reject);
      });

      console.log(`✓ ${pngFile} → ${pdfFileName}`);
    } catch (error) {
      console.error(`✗ Error converting ${pngFile}:`, error.message);
    }
  }

  console.log('Done! All PDFs created.');
}

convertPngsToPdf().catch(console.error);
