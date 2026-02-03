import React from "react";
import DataTable from "react-data-table-component";
import { Edit, Trash2, Users } from "lucide-react";

const JobTable = ({ jobs, loading, onEdit, onAskDelete, onViewCandidates }) => {
  const formatExperience = (exp) => {
    if (!exp || exp.min == null) return "N/A";

    if (exp.max) {
      return `${exp.min} - ${exp.max} years`;
    }

    return `${exp.min}+ years`;
  };

  const formatSalary = (salary) => {
    if (!salary || !salary.type) return "N/A";

    if (salary.type === "range") {
      return `${salary.min?.toLocaleString()} - ${salary.max?.toLocaleString()} PKR`;
    }

    return salary.label || "N/A";
  };

  const columns = [
    { name: "Title", selector: (row) => row.title, sortable: true },
    { name: "Location", selector: (row) => row.location, sortable: true },
    { name: "Type", selector: (row) => row.employment_type, sortable: true },

    {
      name: "Experience",
      selector: (row) => formatExperience(row.experience),
      sortable: true,
    },

    {
      name: "Salary",
      selector: (row) => formatSalary(row.salary),
      sortable: true,
    },

    {
      name: "Apply Start",
      selector: (row) =>
        row.apply_start_date ? row.apply_start_date.slice(0, 10) : "N/A",
      sortable: true,
    },

    {
      name: "Expiry",
      selector: (row) =>
        row.expiry_date ? row.expiry_date.slice(0, 10) : "N/A",
      sortable: true,
    },

    {
      name: "Actions",
      cell: (row) => (
        <div className="flex flex-row gap-3 items-center">
          <button
            className="cursor-pointer"
            onClick={() => onViewCandidates(row._id)}
            title="View Candidates"
          >
            <Users className="w-4 h-4 text-blue-500 hover:text-blue-700" />
          </button>

          <button
            className="cursor-pointer"
            onClick={() => onEdit(row)}
            title="Edit"
          >
            <Edit className="w-4 h-4 text-indigo-500 hover:text-indigo-700" />
          </button>

          <button
            className="cursor-pointer"
            onClick={() => onAskDelete(row._id)}
            title="Delete"
          >
            <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700" />
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={jobs}
      progressPending={loading}
      pagination
      highlightOnHover
      striped
      noDataComponent={<div className="py-8 text-gray-500">No jobs found</div>}
    />
  );
};

export default JobTable;
