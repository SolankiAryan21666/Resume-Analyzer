import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/landing/Navbar";
import { saveJobDescription } from "../services/api";

const JobDescription = () => {
  const navigate = useNavigate();

  // Job description content
  const [jobDescription, setJobDescription] = useState("");

  // Loading state
  const [loading, setLoading] = useState(false);

  // API error message
  const [error, setError] = useState("");

  // Get uploaded resume ID
  const resumeId = localStorage.getItem("resumeId");

  // Redirect if resume is missing
  useEffect(() => {
    if (!resumeId) {
      navigate("/analyzer");
    }
  }, [resumeId, navigate]);

  // Submit job description
  const handleSubmit = async () => {
    // Validate minimum length
    if (characterCount < 100) {
      setError("Job Description should contain at least 100 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Save job description
      await saveJobDescription({
        resumeId,
        jobDescription,
      });

      // Open dashboard
      navigate("/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to save Job Description.",
      );
    } finally {
      setLoading(false);
    }
  };

  const characterCount = jobDescription.trim().length;

  return (
    <>
      <Navbar />

      <section className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8 lg:py-10">
        <div className=" max-w-5xl mx-auto w-full bg-white rounded-3xl border border-slate-200 shadow-xl p-4 sm:p-6 lg:p-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Paste Job Description
          </h1>

          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-7 text-slate-600">
            Paste the complete job description from LinkedIn, Naukri, Indeed or
            any company career page to compare it with your resume.
          </p>

          <div className="mt-8 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 sm:p-5">
            <p className="text-sm leading-6 text-slate-600">
              Our AI will compare your resume against this Job Description,
              calculate an ATS Match Score, identify missing skills, and provide
              personalized suggestions.
            </p>
          </div>

          <textarea
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            rows={12}
            className="
              w-full
              mt-8
              rounded-2xl
              border
            border-slate-200
            bg-white
              p-4 sm:p-5
            text-slate-700
              leading-7
              resize-none
              transition-all
              duration-300
            hover:border-blue-300
            focus:border-blue-500
              focus:ring-4
            focus:ring-blue-200
              outline-none
            "
            placeholder="Paste the complete Job Description here...
              Example:
              • Required Skills
              • Responsibilities
              • Qualifications
              • Experience
            "
          />

          <div className="mt-3 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
            <span
              className={`font-medium ${
                jobDescription.length >= 100
                  ? "text-green-600"
                  : "text-gray-500"
              }`}
            >
              Characters: {jobDescription.length}
            </span>

            <span className="text-gray-500">Minimum 100 Characters</span>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading || characterCount < 100}
            className="
              mt-8
              w-full
              sm:w-auto
              items-center
              justify-center
              rounded-xl
            bg-blue-600
              px-8
              py-3.5
              font-semibold
            text-white
              shadow-lg
              transition-all
              duration-300
            hover:bg-blue-700
              hover:shadow-xl
            disabled:bg-gray-400
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Analyzing Resume..." : "Generate ATS Report"}
          </button>
        </div>
      </section>
    </>
  );
};

export default JobDescription;
