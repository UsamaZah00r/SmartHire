import React from 'react';
import JobCard from '../components/Jobs/JobCard';
import axios from 'axios';

function Jobs() {
  const [jobs, setJobs] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    async function fetchJobs() {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get("http://localhost:8000/jobs");
        
        // Filter out expired jobs on client side
        const currentDate = new Date();
        const allJobs = response.data.jobs || response.data;
        
        const activeJobs = allJobs.filter(job => {
          if (!job.expiry_date) return true; // Keep jobs without expiry date
          const expiryDate = new Date(job.expiry_date);
          return expiryDate > currentDate;
        });
        
        setJobs(activeJobs);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setError("Failed to load jobs. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <section className="text-center font-extrabold m-4">
        <h1 className="text-3xl mb-6 text-blue-700">All Jobs</h1>
        <div className="flex justify-center items-center h-40">
          <div className="text-gray-600">Loading jobs...</div>
        </div>
      </section>
    );
  }

  // Show error state
  if (error) {
    return (
      <section className="text-center font-extrabold m-4">
        <h1 className="text-3xl mb-6 text-blue-700">All Jobs</h1>
        <div className="flex justify-center items-center h-40">
          <div className="text-red-600">{error}</div>
        </div>
      </section>
    );
  }

  // Show empty state
  if (jobs.length === 0) {
    return (
      <section className="text-center font-extrabold m-4">
        <h1 className="text-3xl mb-6 text-blue-700">All Jobs</h1>
        <div className="flex justify-center items-center h-40">
          <div className="text-gray-600">
            <p className="text-xl mb-2">No active jobs available at the moment</p>
            <p className="text-sm text-gray-500">Check back later for new job postings</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="text-center font-extrabold m-4">
      <h1 className="text-3xl mb-6 text-blue-700">All Jobs</h1>
      <p className="text-gray-600 mb-6 font-normal">
        Showing {jobs.length} active job{jobs.length !== 1 ? 's' : ''}
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </section>
  );
}

export default Jobs;