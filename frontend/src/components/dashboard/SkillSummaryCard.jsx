import { BarChart3, CheckCircle2, XCircle, Target } from "lucide-react";
import Card from "./Card";

const SkillSummaryCard = ({ matchedSkills = [], missingSkills = [] }) => {
  const totalSkills = matchedSkills.length + missingSkills.length;

  const matchPercentage =
    totalSkills === 0
      ? 0
      : Math.round((matchedSkills.length / totalSkills) * 100);

  const getProgressColor = () => {
    if (matchPercentage >= 80) return "bg-green-500";

    if (matchPercentage >= 60) return "bg-yellow-500";

    return "bg-red-500";
  };

  const getStatus = () => {
    if (matchPercentage >= 90) return "Excellent Resume Match";

    if (matchPercentage >= 75) return "Very Good Resume Match";

    if (matchPercentage >= 60) return "Good Resume Match";

    if (matchPercentage >= 40) return "Average Resume Match";

    return "Needs Improvement";
  };

  const getStatusColor = () => {
    if (matchPercentage >= 80) return "text-green-600";

    if (matchPercentage >= 60) return "text-yellow-600";

    return "text-red-600";
  };

  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow">
            <BarChart3 className="text-white" size={20} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">Skill Summary</h2>

            <p className="text-sm text-slate-500">
              Overall comparison with the Job Description
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="text-right">
          <p className="text-3xl font-extrabold text-blue-600">
            {matchPercentage}%
          </p>

          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">
            MATCH
          </p>
        </div>
      </div>

      <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
        <p className="text-sm leading-6 text-gray-600">
          This overview compares the required skills from the Job Description
          with the skills detected in your resume.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="font-semibold text-gray-700">Resume Match</span>

          <span className="text-sm font-semibold text-slate-500">
            {matchPercentage}%
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <div
            className={`${getProgressColor()} h-2.5 rounded-full transition-all duration-700`}
            style={{
              width: `${matchPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50">
          <div className="flex items-center gap-3">
            <Target className="text-blue-600" size={20} />

            <span>Total Skills</span>
          </div>

          <span className="font-semibold text-base">{totalSkills}</span>
        </div>

        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-green-50">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-green-600" size={20} />

            <span>Matched Skills</span>
          </div>

          <span className="font-semibold text-base text-green-600">
            {matchedSkills.length}
          </span>
        </div>

        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-red-50">
          <div className="flex items-center gap-3">
            <XCircle className="text-red-600" size={20} />

            <span>Missing Skills</span>
          </div>

          <span className="font-semibold text-base text-red-600">
            {missingSkills.length}
          </span>
        </div>
      </div>

      {/* Status */}
      <div className="mt-4 p-4 rounded-xl bg-slate-50 border">
        <h3 className={`font-semibold text-base ${getStatusColor()}`}>
          {getStatus()}
        </h3>

        <p className="text-gray-600 text-sm mt-1 leading-6">
          {matchPercentage >= 75
            ? "Your resume already aligns well with this job description. Improving a few remaining skills can further increase your ATS score."
            : "Focus on learning the missing technologies and include relevant projects that demonstrate these skills to improve your ATS score."}
        </p>
      </div>
    </Card>
  );
};

export default SkillSummaryCard;
