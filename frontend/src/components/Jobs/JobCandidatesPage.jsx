// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";

// const JobCandidatesPage = () => {
//   const { jobId } = useParams();
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchCandidates = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`http://localhost:8000/applications/job/${jobId}`);
//       setCandidates(res.data || []);
//     } catch (err) {
//       console.error("Error fetching candidates", err);
//       toast.error("Failed to load candidates");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCandidates();
//   }, [jobId]);

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-4">Candidates for Job #{jobId}</h1>

//       {loading ? (
//         <p>Loading...</p>
//       ) : candidates.length === 0 ? (
//         <p>No candidates have applied yet.</p>
//       ) : (
//         <div className="space-y-4">
//           {candidates.map((c) => (
//             <div key={c._id} className="p-4 bg-white rounded-md shadow border">
//               <h3 className="font-semibold">{c.name}</h3>
//               <p>Email: {c.email}</p>
//               <p>Experience: {c.experience}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default JobCandidatesPage;
