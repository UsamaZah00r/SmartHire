import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Briefcase, Wallet, GraduationCap, Calendar } from 'lucide-react';

function JobCard({ job }) {
  const navigate = useNavigate();

  // Function to create markup from HTML string
  const createMarkup = (htmlContent) => {
    return { __html: htmlContent };
  };

  // Function to strip HTML tags for the short description
  const stripHtml = (html) => {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '').substring(0, 120) + '...';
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

  // Check if job is expired
  const isJobExpired = (job) => {
    if (!job.expiry_date) return false;
    const now = new Date();
    const expiryDate = new Date(job.expiry_date);
    return now > expiryDate;
  };

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const jobExpired = isJobExpired(job);

  return (
    <div
      className={`bg-white max-w-sm w-full sm:w-[45%] lg:w-[30%] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow ${
        jobExpired ? 'opacity-70' : ''
      }`}
    >
      {/* Expired Badge */}
      {jobExpired && (
        <div className="bg-red-500 text-white text-xs font-medium py-1 px-3 text-center">
          Expired
        </div>
      )}
      
      <img
        className="w-full h-40 object-cover"
        src="1.jfif"
        alt={job.title}
      />

      <div className="px-6 py-4 text-left">
        <div className="flex justify-between items-start mb-2">
          <h2 className="font-bold text-xl text-gray-800 flex-1">{job.title}</h2>
          {jobExpired && (
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded ml-2">
              Closed
            </span>
          )}
        </div>
        
        {/* Category */}
        <div className="mb-2">
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
            {job.category}
          </span>
        </div>

        {/* Description with HTML content stripped for preview */}
        <div 
          className="text-gray-600 text-sm mb-4 line-clamp-2"
          dangerouslySetInnerHTML={createMarkup(
            job.description ? 
            `<p>${stripHtml(job.description)}</p>` : 
            '<p>No description available</p>'
          )}
        />

        <div className="flex flex-col gap-2 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-blue-600" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase size={16} className="text-blue-600" />
            <span>{job.employment_type}</span>
          </div>
          <div className="flex items-center gap-2">
            <Wallet size={16} className="text-blue-600" />
            <span>{formatSalary(job.salary)}</span>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap size={16} className="text-blue-600" />
            <span>{job.qualification}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-blue-600" />
            <span>Expires: {formatDate(job.expiry_date)}</span>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-3">
          <span className="text-xs text-gray-500">Experience:</span>
          <span className="text-sm text-gray-700 ml-2">{formatExperience(job.experience)}</span>
        </div>
      </div>

      <div className="px-6 py-3 bg-blue-50 text-blue-800 text-sm font-medium flex justify-between items-center">
        <span>{formatExperience(job.experience)}</span>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/allJobs/${job._id}`);
          }}
          className={`px-3 py-1 rounded-lg text-sm hover:bg-blue-700 cursor-pointer ${
            jobExpired 
              ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
          disabled={jobExpired}
        >
          {jobExpired ? 'Expired' : 'View Details'}
        </button>
      </div>
    </div>
  );
}

export default JobCard;