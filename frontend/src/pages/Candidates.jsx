import React, { useEffect, useState, useCallback } from "react";
import DataTable from "react-data-table-component";
import { MoreHorizontal, Eye, Trash2 } from "lucide-react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Modal from "react-modal";

const Candidates = () => {
  const [loading, setLoading] = useState(true);
  const [candidates, setCandidates] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const { jobId } = useParams();
  const [viewModal, setViewModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchCandidatesForJob = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:8000/application/${jobId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const applicants = res.data.data.applicants;
      const formatted = applicants.map((app, index) => ({
        tableId: index + 1,
        _id: app.application._id,
        name: app.candidate.name,
        email: app.candidate.email,
        resume: app.candidate.profile?.resume || "",
        appliedDate: app.appliedDate?.slice(0, 10),
        status: app.application.status,
        jobTitle: app.job?.title,
        full: app,
      }));

      setCandidates(formatted);
      setLoading(false);
    } catch (err) {
      console.log("Error fetching candidates:", err);
      setLoading(false);
    }
  }, [jobId]);

  const fetchAllCandidates = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:8000/application/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const apps = res.data.data;
      const formatted = apps.map((app, index) => ({
        tableId: index + 1,
        _id: app._id,
        name: app.candidate?.name || "N/A",
        email: app.candidate?.email || "N/A",
        resume: app.candidate?.profile?.resume || "",
        appliedDate: app.createdAt?.slice(0, 10) || "N/A",
        status: app.status || "apply",
        jobTitle: app.job?.title || "Job Deleted",
        full: app,
      }));

      setCandidates(formatted);
      setLoading(false);
    } catch (err) {
      console.log("Error fetching all candidates:", err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (jobId) fetchCandidatesForJob();
    else fetchAllCandidates();
  }, [jobId, fetchCandidatesForJob, fetchAllCandidates]);

  const updateStatus = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:8000/application/status/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      jobId ? fetchCandidatesForJob() : fetchAllCandidates();
      setOpenMenu(null);
    } catch (err) {
      console.log("Status update failed:", err);
    }
  };

  const deleteApplication = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:8000/application/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      jobId ? fetchCandidatesForJob() : fetchAllCandidates();
      setOpenMenu(null);
    } catch (err) {
      console.log("Delete failed:", err);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "apply":
        return "bg-gray-200 text-gray-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "reviewed":
        return "bg-blue-100 text-blue-700";
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const columns = [
    { name: "ID", selector: (row) => row.tableId, sortable: true },
    { name: "Name", selector: (row) => row.name },
    { name: "Job Name", selector: (row) => row.jobTitle, sortable: true },
    { name: "Email", selector: (row) => row.email },

    {
      name: "Status",
      selector: (row) => (
        <span
          className={`px-2 py-1 rounded text-xs ${getStatusBadge(row.status)}`}
        >
          {row.status}
        </span>
      ),
    },

    {
      name: "Actions",
      cell: (row) => (
        <div className="relative">
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 border border-transparent hover:border-gray-200"
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenu(openMenu === row._id ? null : row._id);
            }}
          >
            <MoreHorizontal className="w-4 h-4 text-gray-600" />
          </button>

          {openMenu === row._id && (
            <div className="absolute right-0 top-10 bg-white shadow-lg border border-gray-200 rounded-lg w-48 z-50 animate-in fade-in-0 zoom-in-95">
              <button
                className="flex items-center gap-3 p-3 hover:bg-blue-50 text-gray-700 hover:text-blue-700 w-full text-sm transition-colors duration-200 border-b border-gray-100"
                onClick={() => {
                  setSelectedUser(row.full);
                  setViewModal(true);
                  setOpenMenu(null);
                }}
              >
                <div className="p-1.5 bg-blue-100 rounded-lg">
                  <Eye className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <span className="font-medium">View Details</span>
              </button>

              <div className="p-3 border-b border-gray-100">
                <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  Update Status
                </label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                  value={row.status}
                  onChange={(e) => {
                    updateStatus(row._id, e.target.value);
                    setOpenMenu(null);
                  }}
                >
                  <option value="apply" className="text-gray-700">
                    Applied
                  </option>
                  <option value="pending" className="text-yellow-700">
                    Pending
                  </option>
                  <option value="reviewed" className="text-blue-700">
                    Reviewed
                  </option>
                  <option value="approved" className="text-green-700">
                    Approved
                  </option>
                  <option value="rejected" className="text-red-700">
                    Rejected
                  </option>
                </select>
              </div>

              <button
                className="flex items-center gap-3 p-3 hover:bg-red-50 text-gray-700 hover:text-red-700 w-full text-sm transition-colors duration-200"
                onClick={() => {
                  setDeleteId(row._id);
                  setDeleteModal(true);
                  setOpenMenu(null);
                }}
              >
                <div className="p-1.5 bg-red-100 rounded-lg">
                  <Trash2 className="w-3.5 h-3.5 text-red-600" />
                </div>
                <span className="font-medium">Delete</span>
              </button>
            </div>
          )}
        </div>
      ),
      width: "100px",
      minWidth: "100px",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-4">Candidates</h1>
      <div className="bg-white p-4 shadow rounded">
        <DataTable
          columns={columns}
          data={candidates}
          progressPending={loading}
          pagination
          highlightOnHover
        />
      </div>
      <Modal
        isOpen={viewModal}
        onRequestClose={() => setViewModal(false)}
        className="
          w-[90%] max-w-[700px] mx-auto mt-20 
          bg-white p-6 rounded-lg shadow-lg outline-none 
          max-h-[85vh] overflow-y-auto
        "
        overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-start z-50"
      >
        {selectedUser && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Applicant Details</h2>

            <img
              src={selectedUser.candidate?.profile?.avatar}
              className="w-24 h-24 rounded-full mx-auto"
            />

            <p>
              <strong>Name:</strong> {selectedUser.candidate?.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedUser.candidate?.email}
            </p>
            <p>
              <strong>Address:</strong>{" "}
              {selectedUser.candidate?.profile?.address}
            </p>
            <p>
              <strong>Summary:</strong>{" "}
              {selectedUser.candidate?.profile?.summary}
            </p>

            <p>
              <strong>Skills:</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedUser.candidate?.profile?.skill?.map((s, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-200 rounded text-sm"
                >
                  {s}
                </span>
              ))}
            </div>

            {selectedUser.candidate?.profile?.resume && (
              <a
                href={selectedUser.candidate.profile.resume}
                target="_blank"
                className="text-blue-600 underline"
              >
                View Resume
              </a>
            )}

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setViewModal(false)}
                className="px-4 py-2 bg-gray-700 text-white rounded"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
      <Modal
        isOpen={deleteModal}
        onRequestClose={() => setDeleteModal(false)}
        className="w-[90%] max-w-[400px] mx-auto mt-40 bg-white p-6 rounded-lg shadow-lg outline-none"
        overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-start z-50"
      >
        <h2 className="text-lg font-semibold">Delete Applicant</h2>
        <p className="text-sm text-gray-600 mt-2">
          Are you sure you want to delete this applicant?
        </p>

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => setDeleteModal(false)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={async () => {
              await deleteApplication(deleteId);

              setDeleteModal(false);
            }}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Candidates;
