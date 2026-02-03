import React, { useEffect, useState } from "react";
import { Briefcase, Building2, Users, Clock } from "lucide-react";
import {
  getAllJobs,
  getAllApplications,
  getRecentJobs,
  getAllUsers,
} from "../components/services/api";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState({
    jobs: 0,
    applications: 0,
    users: 0,
  });
  const [recentJobs, setRecentJobs] = useState([]);

  const getCurrentUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch (error) {
      return console.log("Error", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const currentUser = getCurrentUser();

        if (!currentUser) {
          console.error("No user found");
          return;
        }

        if (currentUser.role === "company") {
          const token = localStorage.getItem("token");

          const myJobsRes = await fetch(`http://localhost:8000/jobs/my-jobs`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const myJobs = await myJobsRes.json();

          const myAppsRes = await fetch(
            `http://localhost:8000/application/all`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          const myApps = await myAppsRes.json();

          const users = await getAllUsers();

          const recent = myJobs.slice(0, 3);

          setStats({
            jobs: myJobs.length,
            applications: myApps.total || myApps.length || 0,
            users: users.active || 0,
          });

          setRecentJobs(recent);
        } else {
          const [jobs, apps, users, recent] = await Promise.all([
            getAllJobs(),
            getAllApplications(),
            getAllUsers(),
            getRecentJobs(3),
          ]);

          setStats({
            jobs: jobs.length,
            applications: apps.total || 0,
            users: users.active || 0,
          });

          setRecentJobs(recent);
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err.message);
      }
    };

    fetchData();
  }, []);

  const ActivityItem = ({ job }) => (
    <div className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition">
      <div className="bg-indigo-100 p-3 rounded-full">
        <Clock className="w-5 h-5 text-indigo-600" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{job.title}</p>
        <p className="text-sm text-gray-500">{job.category || "General"}</p>
      </div>
      <span className="text-sm text-gray-500">
        {new Date(job.createdAt).toLocaleDateString()}
      </span>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="bg-linear-to-r from-indigo-600 to-indigo-700 p-8 rounded-lg shadow-lg">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <h2 className="font-bold text-3xl text-white">
              Welcome to Job Portal
            </h2>
            <p className="text-indigo-100 text-lg">
              Track your job postings and applications
            </p>
          </div>
          <div className="flex gap-4">
            <button className="bg-white text-indigo-600 px-6 py-2 rounded-md hover:bg-indigo-50 transition font-medium">
              Post a Job
            </button>
            <button className="border-2 border-white text-white px-6 py-2 rounded-md hover:bg-white/10 transition font-medium">
              Browse Jobs
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-gray-600 text-sm">My Jobs Posted</span>
              <h3 className="text-2xl font-bold text-gray-900">{stats.jobs}</h3>
            </div>
            <Briefcase className="w-8 h-8 text-indigo-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-gray-600 text-sm">My Applications</span>
              <h3 className="text-2xl font-bold text-gray-900">
                {stats.applications}
              </h3>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-gray-600 text-sm">Active Users</span>
              <h3 className="text-2xl font-bold text-gray-900">
                {stats.users}
              </h3>
            </div>
            <Building2 className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">
            My Recent Jobs
          </h3>
          <Link
            to="/jobs"
            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium cursor-pointer hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="space-y-4">
          {recentJobs.length > 0 ? (
            recentJobs.map((job) => <ActivityItem key={job._id} job={job} />)
          ) : (
            <p className="text-gray-500 text-sm text-center">
              No jobs posted yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
