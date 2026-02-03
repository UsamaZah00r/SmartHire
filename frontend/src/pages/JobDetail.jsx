import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJob } from "../components/services/api";
import { MapPin, Briefcase, Calendar, GraduationCap, DollarSign, CheckCircle, Clock, XCircle } from "lucide-react";
import axios from "axios";

function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applying, setApplying] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [hasApplied, setHasApplied] = useState(false);
  const [applicationPeriod, setApplicationPeriod] = useState({
    isOpen: false,
    notStarted: false,
    expired: false,
    message: ""
  });

  // Check application period status
  const checkApplicationPeriod = (job) => {
    if (!job) return;
    
    const currentDate = new Date();
    const applyStartDate = new Date(job.apply_start_date);
    const expiryDate = new Date(job.expiry_date);

    if (currentDate < applyStartDate) {
      setApplicationPeriod({
        isOpen: false,
        notStarted: true,
        expired: false,
        message: `Applications open on ${applyStartDate.toLocaleDateString()}`
      });
    } else if (currentDate > expiryDate) {
      setApplicationPeriod({
        isOpen: false,
        notStarted: false,
        expired: true,
        message: "Application period has ended"
      });
    } else {
      setApplicationPeriod({
        isOpen: true,
        notStarted: false,
        expired: false,
        message: "Applications are open"
      });
    }
  };

  // Fetch job data and check application status
  useEffect(() => {
    let mounted = true;
    
    async function fetchJobAndApplicationStatus() {
      try {
        setLoading(true);
        
        // Fetch job details
        const data = await getJob(id);
        if (!mounted) return;
        setJob(data || null);
        
        // Check application period
        checkApplicationPeriod(data);

        // Check if user has already applied to this job
        try {
          const applicationResponse = await axios.get(
            `http://localhost:8000/application/check/${id}`,
            { withCredentials: true }
          );
          
          if (!mounted) return;
          setHasApplied(applicationResponse.data.hasApplied);
        } catch (checkError) {
          console.log("Check application endpoint not available");
        }
        
      } catch (err) {
        if (!mounted) return;
        setError(err.message || "Failed to load job");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    if (id) fetchJobAndApplicationStatus();
    return () => (mounted = false);
  }, [id]);

  // Handle Apply with all validations
  const handleApply = async () => {
    // Prevent applying if conditions not met
    if (hasApplied || !applicationPeriod.isOpen) {
      return;
    }

    setApplying(true);
    setApplicationStatus(null);
    
    try {
      const response = await axios.post(
        `http://localhost:8000/application/${id}/apply`, 
        {},
        { withCredentials: true }
      );
      
      console.log(`Applied to job ${id}`, response.data);
      
      if (response.data.hasApplied || response.data.applicationStatus === "already_applied") {
        setApplicationStatus("already_applied");
        setHasApplied(true);
      } else if (response.data.applicationStatus === "success") {
        setApplicationStatus("success");
        setHasApplied(true);
      }
      
    } catch (err) {
      if (err.response?.status === 400) {
        const errorData = err.response.data;
        
        if (errorData.applicationStatus === "already_applied") {
          setApplicationStatus("already_applied");
          setHasApplied(true);
        } else if (errorData.applicationStatus === "not_started") {
          setApplicationStatus("not_started");
          checkApplicationPeriod(job); // Re-check period status
        } else if (errorData.applicationStatus === "expired") {
          setApplicationStatus("expired");
          checkApplicationPeriod(job); // Re-check period status
        } else {
          setApplicationStatus("error");
        }
      } else if (err.code === 'ERR_NETWORK' || err.code === 'ERR_CONNECTION_REFUSED') {
        setApplicationStatus("backend_down");
      } else {
        setApplicationStatus("error");
        console.error("Application failed:", err);
      }
    } finally {
      setApplying(false);
    }
  };

  // Function to create markup from HTML string
  const createMarkup = (htmlContent) => {
    return { __html: htmlContent };
  };

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Format salary display based on type
  const formatSalary = (salary) => {
    if (!salary) return "Not specified";
    
    if (salary.type === "range") {
      return `$${salary.min?.toLocaleString()} - $${salary.max?.toLocaleString()}`;
    } else if (salary.type === "label") {
      return salary.label;
    }
    return "Not specified";
  };

  // Format experience display
  const formatExperience = (experience) => {
    if (!experience) return "Not specified";
    
    if (experience.max) {
      return `${experience.min} - ${experience.max} years`;
    } else {
      return `${experience.min}+ years`;
    }
  };

  // Get button text based on status
  const getButtonText = () => {
    if (hasApplied) {
      return { text: "Already Applied", icon: <CheckCircle size={18} /> };
    }
    
    if (!applicationPeriod.isOpen) {
      if (applicationPeriod.notStarted) {
        return { text: "Applications Not Open", icon: <Clock size={18} /> };
      }
      if (applicationPeriod.expired) {
        return { text: "Applications Closed", icon: <XCircle size={18} /> };
      }
    }
    
    if (applying) {
      return { text: "Applying...", icon: null };
    }
    
    if (applicationStatus === "success") {
      return { text: "Applied Successfully!", icon: <CheckCircle size={18} /> };
    }
    
    return { text: "Apply Now", icon: null };
  };

  // Get button styling based on status
  const getButtonStyle = () => {
    if (hasApplied || applicationStatus === "success") {
      return "bg-green-500 text-white hover:bg-green-600";
    }
    
    if (!applicationPeriod.isOpen) {
      return "bg-gray-400 text-gray-600 cursor-not-allowed";
    }
    
    return "bg-blue-600 text-white hover:bg-blue-700";
  };

  if (loading) return <div className="p-6 text-center text-gray-600">Loading job...</div>;
  if (error) return <div className="p-6 text-red-600 text-center">{error}</div>;
  if (!job) return <div className="p-6 text-center">Job not found</div>;

  const buttonInfo = getButtonText();
  const buttonStyle = getButtonStyle();

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6">
      <div className="bg-white shadow-md rounded-2xl overflow-hidden">
        {/* Header */}
        <div className={`p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white ${
          applicationPeriod.isOpen ? 'bg-blue-600' : 
          applicationPeriod.expired ? 'bg-gray-500' : 'bg-blue-400'
        }`}>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
              <h1 className="text-2xl font-semibold">{job.title}</h1>
              {!applicationPeriod.isOpen && (
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  applicationPeriod.notStarted ? 'bg-yellow-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {applicationPeriod.notStarted ? 'Coming Soon' : 'Closed'}
                </span>
              )}
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm opacity-90">
              <span className="flex items-center gap-1">
                <MapPin size={16} />
                {job.location}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase size={16} />
                {job.employment_type}
              </span>
              <span className="flex items-center gap-1">
                <GraduationCap size={16} />
                {job.qualification}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign size={16} />
                {formatSalary(job.salary)}
              </span>
            </div>

            {/* Application Period Status */}
            <div className="mt-3 p-2 bg-white bg-opacity-20 rounded">
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={16} />
                <span>
                  <strong>Application Period:</strong> {formatDate(job.apply_start_date)} to {formatDate(job.expiry_date)}
                </span>
              </div>
              <div className="text-sm mt-1 font-medium">
                {applicationPeriod.message}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 min-w-[200px]">
            <button
              onClick={handleApply}
              disabled={applying || hasApplied || !applicationPeriod.isOpen}
              className={`px-6 py-3 rounded-md font-medium transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 ${buttonStyle}`}
            >
              {buttonInfo.icon}
              {buttonInfo.text}
            </button>
            
            {/* Status Messages */}
            {applicationStatus === "error" && (
              <p className="text-red-200 text-sm text-center">
                Failed to apply. Please try again.
              </p>
            )}
            
            {applicationStatus === "already_applied" && (
              <p className="text-yellow-200 text-sm text-center">
                You have already applied to this job.
              </p>
            )}
            
            {applicationStatus === "not_started" && (
              <p className="text-yellow-200 text-sm text-center">
                Applications haven't started yet.
              </p>
            )}
            
            {applicationStatus === "expired" && (
              <p className="text-red-200 text-sm text-center">
                Application period has ended.
              </p>
            )}
            
            {applicationStatus === "backend_down" && (
              <p className="text-red-200 text-sm text-center">
                Server connection failed. Please try again later.
              </p>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="space-y-6 text-gray-700">
            {/* Description with HTML formatting */}
            <section>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Job Description</h2>
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={createMarkup(job.description)}
              />
            </section>

            {/* Requirements */}
            <section>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Requirements</h2>
              <ul className="list-disc list-inside space-y-2">
                {Array.isArray(job.requirements) && job.requirements.length > 0 ? (
                  job.requirements.map((requirement, index) => (
                    <li key={index} className="text-gray-600">{requirement}</li>
                  ))
                ) : (
                  <li className="text-gray-500">No specific requirements listed</li>
                )}
              </ul>
            </section>

            {/* Job Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Qualification */}
              <section>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Qualification</h2>
                <p className="text-gray-600">{job.qualification}</p>
              </section>

              {/* Experience */}
              <section>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Experience</h2>
                <p className="text-gray-600">{formatExperience(job.experience)}</p>
              </section>

              {/* Category */}
              <section>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Category</h2>
                <p className="text-gray-600">{job.category}</p>
              </section>

              {/* Salary */}
              <section>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Salary</h2>
                <p className="text-gray-600">{formatSalary(job.salary)}</p>
              </section>

              {/* Application Dates */}
              <section className="md:col-span-2">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Application Period</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Starts</p>
                    <p className="text-gray-700 font-semibold">{formatDate(job.apply_start_date)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Ends</p>
                    <p className="text-gray-700 font-semibold">{formatDate(job.expiry_date)}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-sm text-gray-500 font-medium">Current Status</p>
                    <p className={`font-semibold ${
                      applicationPeriod.isOpen ? 'text-green-600' : 
                      applicationPeriod.notStarted ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {applicationPeriod.message}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDetail;