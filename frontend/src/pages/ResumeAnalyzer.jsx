import Navbar from "../components/landing/Navbar";
import ResumeUpload from "../components/analyzer/ResumeUpload";

const Analyzer = () => {
  return (
    <>
      <Navbar />

      <section className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8 lg:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
          <h1 className="text-center text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
            Resume Analyzer
          </h1>

          <p className="mx-auto mt-3 mb-10 max-w-3xl text-center text-sm sm:text-base lg:text-lg leading-7 text-slate-600">
            Upload your resume in PDF format and compare it against any job
            description to receive an ATS score, missing skills and personalized
            improvement suggestions.
          </p>

          <ResumeUpload />
        </div>
      </section>
    </>
  );
};

export default Analyzer;
