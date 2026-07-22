import { Mail, Phone, Github, Linkedin } from "lucide-react";
import Card from "./Card";

const ContactCard = ({ email, phone, github, linkedin }) => {
  return (
    <Card className="h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow">
          <Mail className="text-white" size={20} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Contact Information
          </h2>

          <p className="text-sm text-gray-500">
            Personal details found in resume
          </p>
        </div>
      </div>

      <div className="mb-4 rounded-xl border border-indigo-100 bg-indigo-50 p-3">
        <p className="text-sm leading-5 text-gray-600">
          These contact details were automatically extracted from your resume.
          Make sure they are accurate and up to date so recruiters can easily
          reach you.
        </p>
      </div>

      <div className="space-y-5">
        <InfoRow
          icon={<Mail size={16} />}
          title="Email"
          value={email}
          available={!!email}
        />

        <InfoRow
          icon={<Phone size={16} />}
          title="Phone"
          value={phone}
          available={!!phone}
        />

        <InfoRow
          icon={<Github size={16} />}
          title="GitHub"
          value={
            github ? (
              <a
                href={`https://github.com/${github}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                View Profile
              </a>
            ) : null
          }
          available={!!github}
        />

        <InfoRow
          icon={<Linkedin size={16} />}
          title="LinkedIn"
          value={
            linkedin ? (
              <a
                href={`https://linkedin.com/in/${linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                View Profile
              </a>
            ) : null
          }
          available={!!linkedin}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-gray-100 pt-4">
        <div className="rounded-lg bg-slate-50 p-3 text-center">
          <p className="text-xs uppercase tracking-wide text-gray-500">Email</p>

          <p
            className={`text-base font-semibold ${
              email ? "text-green-600" : "text-red-500"
            }`}
          >
            {email ? "Found" : "Missing"}
          </p>
        </div>

        <div className="rounded-lg bg-slate-50 p-3 text-center">
          <p className="text-xs uppercase tracking-wide text-gray-500">Phone</p>

          <p
            className={`text-base font-semibold ${
              phone ? "text-green-600" : "text-red-500"
            }`}
          >
            {phone ? "Found" : "Missing"}
          </p>
        </div>
      </div>
    </Card>
  );
};

const InfoRow = ({ icon, title, value, available = true }) => {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 transition duration-200 hover:border-blue-200 hover:shadow-sm">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
        {icon}
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-wide font-medium text-gray-500">
          {title}
        </p>

        <div className="mt-0.5 break-all text-sm font-medium text-gray-800">
          {!available ? (
            <span className="text-gray-400 italic">Not Available</span>
          ) : (
            value
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactCard;
