import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import axios from "axios";
import toast from "react-hot-toast";
import { Plus, X, LayoutGrid, Rows } from "lucide-react";
import CreateJobs from "../components/modals/CreateJobs";
import JobTable from "../components/Jobs/JobTable";
import JobCards from "../components/Jobs/JobCards";
import { useNavigate } from "react-router-dom";

Modal.setAppElement("#root");

const API_BASE = "http://localhost:8000";

const JobsPage = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [mode, setMode] = useState("create");
  const [editJob, setEditJob] = useState(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [view, setView] = useState("table");

  const handleViewCandidates = (jobId) => {
    navigate(`/candidates/${jobId}`);
  };

  const fetchJobs = async () => {
    try {
      setLoading(true);

      const currentUser = JSON.parse(localStorage.getItem("user"));

      let res;
      if (currentUser.role === "company") {
        res = await axios.get(`${API_BASE}/jobs/my-jobs`, {
          headers: {
            Authorization: `Bearer ${currentUser.token}`,
          },
        });
      } else {
        res = await axios.get(`${API_BASE}/jobs`);
      }

      setJobs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error("Failed to fetch jobs");
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (jobId) => {
    try {
      await axios.delete(`${API_BASE}/jobs/${jobId}`);
      toast.success("Job deleted successfully");
      fetchJobs();
    } catch (err) {
      toast.error("Failed to delete job");
      console.error("Delete Error:", err);
    } finally {
      setConfirmModalOpen(false);
      setJobToDelete(null);
    }
  };

  const handleJobDone = () => {
    fetchJobs();
    setModalIsOpen(false);
    setEditJob(null);
    setMode("create");
  };

  const handleAskDelete = (id) => {
    setJobToDelete(id);
    setConfirmModalOpen(true);
  };

  const handleEdit = (job) => {
    setMode("edit");
    setEditJob(job);
    setModalIsOpen(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Jobs</h1>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setView("table")}
            className={`p-2 rounded-md transition ${
              view === "table"
                ? "bg-indigo-600 text-white shadow"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
            title="Table View"
          >
            <Rows className="w-5 h-5" />
          </button>

          <button
            onClick={() => setView("cards")}
            className={`p-2 rounded-md transition ${
              view === "cards"
                ? "bg-indigo-600 text-white shadow"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
            title="Cards View"
          >
            <LayoutGrid className="w-5 h-5" />
          </button>

          <button
            onClick={() => {
              setMode("create");
              setEditJob(null);
              setModalIsOpen(true);
            }}
            className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition cursor-pointer shadow-md"
          >
            <Plus className="mr-1" /> Create Post
          </button>
        </div>
      </div>

      <div
        className={`${
          view === "table"
            ? "bg-white border border-gray-300 rounded-md p-4 shadow-lg"
            : ""
        }`}
      >
        {view === "table" ? (
          <JobTable
            jobs={jobs}
            loading={loading}
            onEdit={handleEdit}
            onAskDelete={handleAskDelete}
            onViewCandidates={handleViewCandidates}
          />
        ) : (
          <JobCards
            jobs={jobs}
            loading={loading}
            onEdit={handleEdit}
            onAskDelete={handleAskDelete}
            onViewCandidates={(id) => navigate(`/candidates/${id}`)}
          />
        )}
      </div>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => {
          setModalIsOpen(false);
          setEditJob(null);
          setMode("create");
        }}
        contentLabel="Create/Edit Job"
        className="
          w-[90%] max-w-[1000px] mx-auto mt-20 
          bg-white p-6 rounded-lg shadow-lg outline-none 
          max-h-[85vh] overflow-y-auto
        "
        overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-start z-50"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {mode === "edit" ? "Edit Job" : "Create New Job"}
          </h2>

          <button
            onClick={() => {
              setModalIsOpen(false);
              setEditJob(null);
              setMode("create");
            }}
            className="text-gray-600 hover:text-gray-900 text-2xl font-bold cursor-pointer"
          >
            <X />
          </button>
        </div>

        <CreateJobs mode={mode} jobData={editJob} onSuccess={handleJobDone} />
      </Modal>

      <Modal
        isOpen={confirmModalOpen}
        onRequestClose={() => {
          setConfirmModalOpen(false);
          setJobToDelete(null);
        }}
        contentLabel="Confirm Delete"
        className="w-[90%] max-w-[480px] mx-auto mt-60 bg-white p-6 rounded-lg shadow-lg outline-none"
        overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-start z-50"
      >
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-gray-800">Delete Job</h2>

          <p className="text-sm text-gray-600">
            Are you sure you want to delete this job?
          </p>

          <div className="flex justify-end gap-3 mt-2">
            <button
              onClick={() => {
                setConfirmModalOpen(false);
                setJobToDelete(null);
              }}
              className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                if (jobToDelete) deleteJob(jobToDelete);
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default JobsPage;
