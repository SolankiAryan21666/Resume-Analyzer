const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

// Maximum allowed upload size (5 MB)
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const UPLOAD_PATH = "uploads/";

// Configure uploaded file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_PATH);
  },

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${crypto.randomUUID()}${path.extname(file.originalname)}`;

    cb(null, uniqueName);
  },
});

// Allow only PDF files
const fileFilter = (req, file, cb) => {
  const isPdfMime = file.mimetype === "application/pdf";
  const isPdfExtension =
    path.extname(file.originalname).toLowerCase() === ".pdf";

  if (!isPdfMime || !isPdfExtension) {
    return cb(new Error("Only PDF files are allowed."));
  }

  cb(null, true);
};

// Configure multer upload settings
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

module.exports = upload;
