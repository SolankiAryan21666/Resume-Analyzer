const fs = require("fs");
const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.mjs");

// Extract readable text from an uploaded PDF resume
const extractTextFromPDF = async (filePath) => {
  try {
    // Read PDF file and load it into pdf.js
    const data = new Uint8Array(fs.readFileSync(filePath));

    const loadingTask = pdfjsLib.getDocument({
      data,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true,
    });

    const pdf = await loadingTask.promise;

    let fullText = "";

    // Extract text from every page
    for (let page = 1; page <= pdf.numPages; page++) {
      const currentPage = await pdf.getPage(page);

      const content = await currentPage.getTextContent();

      let pageText = "";

      let previousY = null;
      let previousX = null;

      // Reconstruct text while preserving spaces and line breaks
      for (const item of content.items) {
        const text = item.str.trim();

        if (!text) continue;

        const x = item.transform[4];
        const y = item.transform[5];

        //  New Line
        if (previousY !== null && Math.abs(previousY - y) > 6) {
          pageText += "\n";
        }

        //  Space
        else if (previousX !== null && x - previousX > 3) {
          pageText += " ";
        }

        pageText += text;

        previousY = y;
        previousX = x + item.width;
      }

      fullText += pageText + "\n";
    }

    // Cleaning Phase
    fullText = fullText

      // remove multiple spaces
      .replace(/[ \t]+/g, " ")

      // remove too many blank lines
      .replace(/\n{3,}/g, "\n\n")

      // fix broken CPI
      .replace(/\bC\s+PI\b/g, "CPI")

      // fix broken CGPA
      .replace(/\bC\s+GPA\b/g, "CGPA")

      // fix Git H ub
      .replace(/\bGit\s+H\s*ub\b/gi, "GitHub")

      // fix Linked In
      .replace(/\bLinked\s+In\b/gi, "LinkedIn")

      // fix Node . js
      .replace(/\bNode\s*\.\s*js\b/gi, "Node.js")

      // fix Express . js
      .replace(/\bExpress\s*\.\s*js\b/gi, "Express.js")

      // fix React . js
      .replace(/\bReact\s*\.\s*js\b/gi, "React.js")

      // fix Mongo DB
      .replace(/\bMongo\s+DB\b/gi, "MongoDB")

      // fix My SQL
      .replace(/\bMy\s+SQL\b/gi, "MySQL")

      // fix years like 202 0
      .replace(/(\d{3})\s+(\d)/g, "$1$2")

      // fix decimal numbers like 6. 88
      .replace(/(\d)\.\s+(\d+)/g, "$1.$2")

      // remove spaces before commas
      .replace(/\s+,/g, ",")

      // remove spaces before periods
      .replace(/\s+\./g, ".")

      .trim();

    return fullText;
  } catch (error) {
    console.error("PDF Parsing Error:", error);

    throw new Error("Unable to extract text from the PDF.");
  }
};

module.exports = extractTextFromPDF;
