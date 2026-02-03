import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getProfile, updateProfile, logout as apiLogout } from "../components/services/api";
import axios from "axios";

function Profile() {
  const { user: authUser, logout: authLogout, updateUserProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [editMode, setEditMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // form fields
  const [fullname, setFullname] = useState("");
  const [address, setAddress] = useState("");
  const [summary, setSummary] = useState("");
  const [skillsInput, setSkillsInput] = useState(""); // comma-separated
  const [avatarFile, setAvatarFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProfile() {
      try {
        setLoading(true);
        setError(null);

        const data = await getProfile();
        const p = data.user?.profile || null;
        setProfile(p);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load profile");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();

    return () => controller.abort();
  }, []);

  // Fetch applied jobs
  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        setJobsLoading(true);
        const response = await axios.get('http://localhost:8000/application/profile/job', {
          withCredentials: true
        });
        
        if (response.data && response.data.job) {
          // Filter out applications with null jobs and remove duplicates
          const uniqueJobs = response.data.job
            .filter(app => app.job !== null) // Remove applications with null jobs
            .reduce((acc, current) => {
              const x = acc.find(item => item.job?._id === current.job?._id);
              if (!x) {
                return acc.concat([current]);
              }
              return acc;
            }, []);
          
          setAppliedJobs(uniqueJobs);
        }
      } catch (err) {
        console.error("Failed to fetch applied jobs:", err);
      } finally {
        setJobsLoading(false);
      }
    };

    fetchAppliedJobs();
  }, []);

  useEffect(() => {
    // when entering edit mode, prefill fields
    if (editMode && profile) {
      setFullname(profile.fullname || "");
      setAddress(profile.address || "");
      setSummary(profile.summary || "");
      setSkillsInput(Array.isArray(profile.skill) ? profile.skill.join(", ") : "");
      setAvatarFile(null);
      setResumeFile(null);
    }
  }, [editMode, profile]);

  const initials = (name) =>
    name
      ? name
          .split(" ")
          .map((n) => n[0])
          .slice(0, 2)
          .join("")
          .toUpperCase()
      : "U";

  async function handleLogout() {
    try {
      await apiLogout();
    } catch (err) {
      // ignore network errors, still clear local auth
      console.error("logout error", err);
    }

    // clear client auth
    if (typeof authLogout === "function") authLogout();
    // redirect to login or reload
    window.location.href = "/";
  }

  async function handleSubmit(e) {
  e.preventDefault();
  setSubmitting(true);

  try {
    const skills = skillsInput.split(",").map((s) => s.trim()).filter(Boolean);

    const form = new FormData();
    form.append("fullname", fullname);
    form.append("address", address);
    form.append("summary", summary);

    if (skills.length > 0) {
      skills.forEach((s) => form.append("skill", s));
    }

    if (avatarFile) {
      form.append("avatar", avatarFile);
    }

    if (resumeFile) {
      form.append("resume", resumeFile);
    }

    await updateProfile(form);

    // Refresh profile - ab fresh data ayega
    const refreshed = await getProfile();
    const updatedProfile = refreshed.user?.profile || null;
    setProfile(updatedProfile);
    
    // AuthContext update karo
    if (updateUserProfile) {
      updateUserProfile(refreshed.user); // ✅ Ab updated user data ayega
    }
    
    setEditMode(false);
  } catch (err) {
    alert(err.message || "Profile update failed");
  } finally {
    setSubmitting(false);
  }
}

  const handleDownloadResume = () => {
    if (profile?.resume) {
      // Create a temporary link to download the resume
      const link = document.createElement('a');
      link.href = profile.resume;
      link.download = `resume_${profile.fullname || 'user'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleRemoveResume = async () => {
    if (!window.confirm("Are you sure you want to remove your resume?")) return;

    try {
      const form = new FormData();
      form.append("removeResume", "true");
      
      await updateProfile(form);
      
      // Refresh profile
      const refreshed = await getProfile();
      setProfile(refreshed.user?.profile || null);
    } catch (err) {
      alert(err.message || "Failed to remove resume");
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'apply': { color: 'bg-blue-100 text-blue-800', text: 'Applied' },
      'pending': { color: 'bg-yellow-100 text-yellow-800', text: 'Pending' },
      'reviewed': { color: 'bg-purple-100 text-purple-800', text: 'Reviewed' },
      'approved': { color: 'bg-green-100 text-green-800', text: 'Approved' },
      'rejected': { color: 'bg-red-100 text-red-800', text: 'Rejected' }
    };
    
    const config = statusConfig[status] || statusConfig['apply'];
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.text}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="bg-blue-600 px-6 py-6">
            <div className="flex items-center gap-4">
              {profile?.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.fullname || authUser?.name || "avatar"}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold text-lg border-4 border-white">
                  {initials(profile?.fullname || authUser?.name)}
                </div>
              )}

              <div className="text-white">
                <h1 className="text-2xl font-semibold">
                  {profile?.fullname || authUser?.name || "Your Name"}
                </h1>
                <p className="text-sm opacity-90">{authUser?.email || ""}</p>
              </div>

              <div className="ml-auto flex items-center gap-3">
                <button
                  onClick={() => setEditMode((s) => !s)}
                  className="bg-white text-blue-600 px-3 py-2 rounded-md font-medium hover:opacity-95 cursor-pointer"
                >
                  {editMode ? "Cancel" : "Edit"}
                </button>

                <button
                  onClick={handleLogout}
                  className="bg-white text-blue-600 px-3 py-2 rounded-md font-medium hover:opacity-95 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            {loading ? (
              <p className="text-sm text-gray-500">Loading profile...</p>
            ) : error ? (
              <p className="text-sm text-red-500">{error}</p>
            ) : (
              <>
                {!editMode && (
                  <div className="space-y-8">
                    {/* Resume Section */}
                    <section>
                      <h2 className="text-lg font-semibold text-blue-600">Resume</h2>
                      <div className="mt-3">
                        {profile?.resume ? (
                          <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
                            <div className="flex-1">
                              <p className="text-green-700 font-medium">Resume uploaded</p>
                              <p className="text-sm text-green-600">
                                {profile.resume.split('/').pop() || 'resume.pdf'}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={handleDownloadResume}
                                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 cursor-pointer"
                              >
                                Download
                              </button>
                              <button
                                onClick={handleRemoveResume}
                                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                            <p className="text-yellow-700">No resume uploaded yet.</p>
                            <p className="text-sm text-yellow-600 mt-1">
                              Upload a resume to apply for jobs faster.
                            </p>
                          </div>
                        )}
                      </div>
                    </section>

                    <section>
                      <h2 className="text-lg font-semibold text-blue-600">Summary</h2>
                      <p className="mt-2 text-gray-700">{profile?.summary || "No summary provided."}</p>
                    </section>

                    <section>
                      <h2 className="text-lg font-semibold text-blue-600">Address</h2>
                      <p className="mt-2 text-gray-700">{profile?.address || "Not specified"}</p>
                    </section>

                    <section>
                      <h2 className="text-lg font-semibold text-blue-600">Skills</h2>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {Array.isArray(profile?.skill) && profile.skill.length > 0 ? (
                          profile.skill.map((s, idx) => (
                            <span key={idx} className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100">
                              {s}
                            </span>
                          ))
                        ) : (
                          <p className="text-gray-500">No skills added yet.</p>
                        )}
                      </div>
                    </section>

                    {/* Applied Jobs Section */}
                    <section>
                      <h2 className="text-lg font-semibold text-blue-600 mb-4">
                        Applied Jobs ({appliedJobs.length})
                      </h2>
                      
                      {jobsLoading ? (
                        <div className="text-center py-4">
                          <p className="text-gray-500">Loading applied jobs...</p>
                        </div>
                      ) : appliedJobs.length > 0 ? (
                        <div className="space-y-4">
                          {appliedJobs.map((application) => (
                            <div 
                              key={application._id}
                              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <h3 className="font-semibold text-lg text-gray-800">
                                    {application.job?.title || "Job Title Not Available"}
                                  </h3>
                                  
                                  <div className="mt-2 space-y-1">
                                    {application.job?.company && (
                                      <p className="text-sm text-gray-600">
                                        <span className="font-medium">Company:</span> {application.job.company}
                                      </p>
                                    )}
                                    <p className="text-sm text-gray-600">
                                      <span className="font-medium">Location:</span> {application.job?.location || "Not specified"}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                      <span className="font-medium">Employment Type:</span> {application.job?.employment_type || "Not specified"}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                      <span className="font-medium">Salary:</span> {application.job?.salary_range || "Not specified"}
                                    </p>
                                  </div>

                                  {application.job?.requirements && application.job.requirements.length > 0 && (
                                    <div className="mt-2">
                                      <p className="text-sm font-medium text-gray-700">Requirements:</p>
                                      <ul className="text-sm text-gray-600 list-disc list-inside">
                                        {application.job.requirements.map((req, index) => (
                                          <li key={index}>{req}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>

                                <div className="text-right space-y-2">
                                  {getStatusBadge(application.status)}
                                  <p className="text-xs text-gray-500">
                                    Applied on {formatDate(application.createdAt)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                          <p className="text-gray-500">You haven't applied to any jobs yet.</p>
                          <p className="text-sm text-gray-400 mt-1">
                            Start browsing jobs and apply to see them here!
                          </p>
                        </div>
                      )}
                    </section>
                  </div>
                )}

                {editMode && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Full name</label>
                      <input
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2"
                        placeholder="Full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <input
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2"
                        placeholder="Address"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Summary</label>
                      <textarea
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2"
                        rows={4}
                        placeholder="A short bio or summary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Skills (comma separated)</label>
                      <input
                        value={skillsInput}
                        onChange={(e) => setSkillsInput(e.target.value)}
                        className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2"
                        placeholder="e.g. JavaScript, React, Node"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Avatar</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Resume (PDF, DOC, DOCX)
                      </label>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                        className="mt-1"
                      />
                      {profile?.resume && !resumeFile && (
                        <p className="text-sm text-green-600 mt-1">
                          Current resume: {profile.resume.split('/').pop() || 'resume.pdf'}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        Upload your resume in PDF or Word format (Max: 5MB)
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:opacity-95 disabled:opacity-60 cursor-pointer"
                      >
                        {submitting ? "Saving..." : "Save profile"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditMode(false)}
                        className="bg-gray-100 text-gray-700 px-3 py-2 rounded-md cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;