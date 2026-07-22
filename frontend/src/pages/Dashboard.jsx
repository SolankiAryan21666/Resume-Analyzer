import { useEffect, useState } from "react";

import Navbar from "../components/landing/Navbar";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import ATSScoreCard from "../components/dashboard/ATSScoreCard";
import SkillsCard from "../components/dashboard/SkillsCard";
import MissingSkillsCard from "../components/dashboard/MissingSkillsCard";
import SkillSummaryCard from "../components/dashboard/SkillSummaryCard";
import ContactCard from "../components/dashboard/ContactCard";
import EducationCard from "../components/dashboard/EducationCard";
import ExperienceCard from "../components/dashboard/ExperienceCard";
import SuggestionsCard from "../components/dashboard/SuggestionsCard";

import { analyzeResume, getResumeAnalysis } from "../services/api";

const Dashboard = () => {
  // Dashboard analysis data
  const [analysis, setAnalysis] = useState(null);

  // Loading indicator
  const [loading, setLoading] = useState(true);

  // API error message
  const [error, setError] = useState("");

  // Load resume analysis on page load
  useEffect(() => {
    // Fetch latest resume analysis
    const loadAnalysis = async () => {
      try {
        // Get uploaded resume ID
        const resumeId = localStorage.getItem("resumeId");

        if (!resumeId) {
          setError("Resume not found.");
          setLoading(false);
          return;
        }

        // Run ATS analysis
        await analyzeResume(resumeId);

        // Fetch analysis result
        const response = await getResumeAnalysis(resumeId);

        // Store analysis data
        setAnalysis(response.data.analysis);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Something went wrong.",
        );
      } finally {
        // Hide loading spinner
        setLoading(false);
      }
    };

    loadAnalysis();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
          <div className="h-12 w-12 sm:h-16 sm:w-16 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

          <p className="mt-5 text-base sm:text-lg font-semibold text-gray-800">
            Analyzing Your Resume
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Please wait while we compare it with the Job Description.
          </p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen items-center justify-center px-6 text-center w-full max-w-lg rounded-xl bg-red-50 font-semibold text-red-600">
          {error}
        </div>
      </>
    );
  }

  if (!analysis) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen items-center justify-center text-lg font-medium text-gray-600">
          Analysis not found.
        </div>
      </>
    );
  }

  const matchedSkills = analysis.matchedSkills ?? [];
  const missingSkills = analysis.missingSkills ?? [];
  const suggestions = analysis.suggestions ?? [];

  return (
    <>
      <Navbar />

      <DashboardLayout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 lg:py-10 space-y-6 lg:space-y-7">
          {/* Row 1 */}
          <div className="grid grid-cols-1 gap-6 lg:gap-7 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <ATSScoreCard score={analysis.atsScore} />
            </div>

            <div className="lg:col-span-2">
              <SkillsCard skills={matchedSkills} />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 gap-6 lg:gap-7 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <SkillSummaryCard
                matchedSkills={matchedSkills}
                missingSkills={missingSkills}
              />
            </div>

            <div className="lg:col-span-2">
              <MissingSkillsCard skills={missingSkills} />
            </div>
          </div>

          {/* Row 3 */}
          <SuggestionsCard suggestions={suggestions} />

          {/* Row 4 */}
          <div className="grid grid-cols-1 gap-6 lg:gap-7 md:grid-cols-2">
            <ContactCard
              email={analysis.email}
              phone={analysis.phone}
              github={analysis.github}
              linkedin={analysis.linkedin}
            />

            <EducationCard education={analysis.education} />
          </div>

          {/* Row 5 */}
          <ExperienceCard experience={analysis.experience} />
        </div>
      </DashboardLayout>
    </>
  );
};

export default Dashboard;
