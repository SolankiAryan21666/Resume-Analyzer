// Health check endpoint for verifying that the API is running
const getHome = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Resume Analyzer API 🚀",
  });
};

module.exports = {
  getHome,
};
