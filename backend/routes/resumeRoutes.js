const express = require("express");

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const validateResumeId = require("../middleware/validateObjectId");

const {
  uploadResume,
  getAllResumes,
  getResumeById,
  addJobDescription,
  analyzeResume,
  getResumeAnalysis,
  downloadResumeReport,
} = require("../controllers/resume");

const router = express.Router();

// Resume Upload
router.post("/upload", protect, upload.single("resume"), uploadResume);

// Job Description
router.post(
  "/:resumeId/job-description",
  protect,
  validateResumeId,
  addJobDescription,
);

// Resume Analysis
router.post("/:resumeId/analyze", protect, validateResumeId, analyzeResume);
router.get("/:resumeId/analysis", protect, validateResumeId, getResumeAnalysis);

router.get(
  "/:resumeId/report",
  protect,
  validateResumeId,
  downloadResumeReport,
);

// Resume retrieval
router.get("/", protect, getAllResumes);
router.get("/:id", protect, validateResumeId, getResumeById);

module.exports = router;
