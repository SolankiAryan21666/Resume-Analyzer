const { uploadResume } = require("./uploadResume");

const { getAllResumes, getResumeById } = require("./getResume");

const {
  addJobDescription,
  analyzeResume,
  getResumeAnalysis,
} = require("./analyzeResume");

const { downloadResumeReport } = require("./reportController");

module.exports = {
  uploadResume,
  getAllResumes,
  getResumeById,
  addJobDescription,
  analyzeResume,
  getResumeAnalysis,
  downloadResumeReport,
};
