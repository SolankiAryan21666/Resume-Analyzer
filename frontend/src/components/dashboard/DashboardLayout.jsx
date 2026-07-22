const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-10">
        {/* Header */}
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 lg:p-8 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
            AI Resume Analysis
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 lg:text-4xl">
            Resume Analysis Report
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            Compare your resume with the uploaded Job Description to evaluate
            ATS compatibility, identify missing skills, and receive personalized
            recommendations that improve your chances of getting shortlisted.
          </p>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-7 lg:space-y-8">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
