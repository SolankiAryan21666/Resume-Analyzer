import Card from "./Card";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import { Award, TrendingUp } from "lucide-react";

const ATSScoreCard = ({ score }) => {
  const getColor = () => {
    if (score >= 80) return "#22C55E";
    if (score >= 60) return "#F59E0B";
    return "#EF4444";
  };

  const chartData = [
    {
      name: "ATS",
      value: score,
      fill: getColor(),
    },
  ];

  const getStatus = () => {
    if (score >= 90) return "Excellent Match";
    if (score >= 75) return "Very Good Match";
    if (score >= 60) return "Good Match";
    if (score >= 40) return "Average Match";
    return "Needs Improvement";
  };

  const getMessage = () => {
    if (score >= 90)
      return "Your resume is highly optimized for Applicant Tracking Systems.";

    if (score >= 75)
      return "Your resume is well optimized but can still be improved.";

    if (score >= 60)
      return "Most required skills are present, but several important keywords are still missing.";

    if (score >= 40)
      return "Your resume requires significant improvements before applying.";

    return "Your resume needs major improvements to increase your chances of getting shortlisted.";
  };

  const color = getColor();
  const status = getStatus();
  const message = getMessage();

  return (
    <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Header */}

      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
          <Award className="text-white" size={22} />
        </div>

        <div className="flex-1">
          <h2 className="text-xl lg:text-2xl font-bold text-slate-900">
            ATS Match Score
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Overall compatibility with the uploaded Job Description
          </p>
        </div>
      </div>

      {/* Chart */}

      <div className="mt-7 flex justify-center">
        <div className="transition-transform duration-300 hover:scale-105">
          <RadialBarChart
            width={250}
            height={250}
            cx="50%"
            cy="50%"
            innerRadius="74%"
            outerRadius="92%"
            barSize={18}
            data={chartData}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />

            <RadialBar dataKey="value" background cornerRadius={14} />

            <text
              x="50%"
              y="47%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-900 text-4xl font-extrabold"
            >
              {score}%
            </text>

            <text
              x="50%"
              y="60%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-400 text-xs font-semibold tracking-[0.25em]"
            >
              ATS SCORE
            </text>
          </RadialBarChart>
        </div>
      </div>

      {/* Status */}

      <div className="mt-6 text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold border"
          style={{
            backgroundColor: `${color}18`,
            color,
            borderColor: `${color}40`,
          }}
        >
          <TrendingUp size={16} />
          {status}
        </span>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm leading-7 text-slate-600">{message}</p>
        </div>
      </div>

      {/* Footer */}

      <div className="mt-6 border-t border-slate-200 pt-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">
              Recommended
            </p>

            <p className="mt-1 font-semibold text-slate-700">
              Target ATS Score
            </p>
          </div>

          <span className="rounded-xl bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
            75%+
          </span>
        </div>
      </div>
    </Card>
  );
};

export default ATSScoreCard;
