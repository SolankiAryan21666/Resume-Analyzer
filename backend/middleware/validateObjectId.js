const mongoose = require("mongoose");

// Validate MongoDB ObjectId before database operations
const validateObjectId = (req, res, next) => {
  const resumeId = req.params.resumeId || req.params.id || req.body.resumeId;

  if (!resumeId) {
    return res.status(400).json({
      success: false,
      message: "Resume ID is required.",
    });
  }

  if (!mongoose.Types.ObjectId.isValid(resumeId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid Resume ID.",
    });
  }

  next();
};

module.exports = validateObjectId;
