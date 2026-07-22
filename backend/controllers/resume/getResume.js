const Resume = require("../../models/Resume");

const getAllResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      user: req.user.id,
    })
      .select("originalFileName matchScore status createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: resumes.length,
      data: resumes,
    });
  } catch (error) {
    console.error("Get All Resume Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).lean();

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found or you are not authorized to access it.",
      });
    }

    return res.status(200).json({
      success: true,
      data: resume,
    });
  } catch (error) {
    console.error("Get Resume By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getAllResumes,
  getResumeById,
};
