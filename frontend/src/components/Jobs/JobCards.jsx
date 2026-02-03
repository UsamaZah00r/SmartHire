import React from "react";
import {
  Edit,
  Trash2,
  MapPin,
  Briefcase,
  BadgeDollarSign,
  Users,
  GraduationCap,
  Calendar,
  Layers,
} from "lucide-react";

const JobCards = ({ jobs, loading, onEdit, onAskDelete, onViewCandidates }) => {
  if (loading) {
    return (
      <div className="w-full flex justify-center py-16 text-gray-600">
        Loading jobs...
      </div>
    );
  }

  if (!jobs || jobs.length === 0) {
    return (
      <div className="w-full flex justify-center py-16 text-gray-500">
        No jobs found
      </div>
    );
  }

  const formatExperience = (exp) => {
    if (!exp || exp.min == null) return "N/A";
    if (exp.max) return `${exp.min} - ${exp.max} months`;
    return `${exp.min}+ months`;
  };

  const formatSalary = (salary) => {
    if (!salary) return "N/A";
    if (salary.type === "range")
      return `${salary.min.toLocaleString()} - ${salary.max.toLocaleString()} PKR`;
    return salary.label;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <div
          key={job._id}
          className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-200"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {job.title}
              </h2>

              <span className="text-xs px-2 py-0.5 mt-1 inline-block bg-gray-100 text-gray-700 rounded-md border border-gray-300">
                {job.category}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onEdit(job)}
                className="p-1 rounded hover:bg-gray-100 transition"
                title="Edit"
              >
                <Edit className="w-4 h-4 text-indigo-500" />
              </button>

              <button
                onClick={() => onAskDelete(job._id)}
                className="p-1 rounded hover:bg-gray-100 transition"
                title="Delete"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span>{job.location}</span>
            </div>

            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-gray-500" />
              <span>{job.employment_type}</span>
            </div>

            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-gray-500" />
              <span>{job.qualification}</span>
            </div>

            <div className="flex items-center gap-2">
              <BadgeDollarSign className="w-4 h-4 text-gray-500" />
              <span>{formatSalary(job.salary)}</span>
            </div>

            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-gray-500" />
              <span>{formatExperience(job.experience)}</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <div className="flex flex-col">
                <span className="text-xs">
                  Apply Start:{" "}
                  <strong className="text-gray-800">
                    {job.apply_start_date?.slice(0, 10)}
                  </strong>
                </span>
                <span className="text-xs">
                  Expires:{" "}
                  <strong className="text-red-600">
                    {job.expiry_date?.slice(0, 10)}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            {new Date(job.apply_start_date) > new Date() ? (
              <span className="text-xs font-medium px-3 py-1 bg-yellow-100 text-yellow-700 rounded-md border">
                Coming Soon
              </span>
            ) : new Date(job.expiry_date) < new Date() ? (
              <span className="text-xs font-medium px-3 py-1 bg-red-100 text-red-600 rounded-md border">
                Expired
              </span>
            ) : (
              <span className="text-xs font-medium px-3 py-1 bg-green-100 text-green-700 rounded-md border">
                Open for Applications
              </span>
            )}
          </div>

          <button
            onClick={() => onViewCandidates(job._id)}
            className="w-full mt-5 flex items-center justify-center gap-2 
              bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 
              transition"
          >
            <Users className="w-4 h-4" />
            View Candidates
          </button>
        </div>
      ))}
    </div>
  );
};

export default JobCards;
