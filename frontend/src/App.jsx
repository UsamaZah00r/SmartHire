import "./App.css";
import { Toaster } from "react-hot-toast";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Auth Pages
import Loginpage from "./components/auth/Loginpage";
import Signuppage from "./components/auth/Signuppage";
import ForgotPassword from "./components/auth/ForgotPassword";

// Layouts & Pages
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Candidates from "./pages/Candidates";
import Jobs from "./pages/Jobs";
import UserLayout from "./components/layout/UserLayout";
import UserHome from "./pages/UserHome";
import JobDetail from "./pages/JobDetail";
import Profile from "./pages/Profile";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import JobsPage from "./pages/Jobspage";
import NotificationsPage from "./pages/Notifications";
import PageNotFound from "./components/PrivateRoute/PageNotFound";

import RoleProtectedRoute from "./components/PrivateRoute/RoleProtectedRoute";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";

const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
  </div>
);

const RootRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  
  if (!user) return <Navigate to="/login" replace />;

  
  if (user.role === "user") return <Navigate to="/" replace />;
  if (user.role === "company") return <Navigate to="/dashboard" replace />;

  return <Navigate to="/login" replace />;
};


function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <AuthProvider>
        
          <Routes>
            <Route path="/login" element={<Loginpage />} />
            <Route path="/signup" element={<Signuppage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}

            <Route path="/" element={<RootRedirect />} />

            {/* 👤 USER Protected Routes */}
            <Route
              element={
                <PrivateRoute>
                  <RoleProtectedRoute allowedRoles={["user"]} />
                </PrivateRoute>
              }
            >
              <Route path="/" element={<UserLayout />}>
                <Route index element={<UserHome />} />
                <Route path="allJobs" element={<Jobs />} />
                <Route path="allJobs/:id" element={<JobDetail />} />
                <Route path="profile" element={<Profile />} />
                <Route path="team" element={<Team />} />
                <Route path="contact" element={<Contact />} />
              </Route>
            </Route>

            <Route
              element={
                <PrivateRoute>
                  <RoleProtectedRoute allowedRoles={["company"]} />
                </PrivateRoute>
              }
            >
              <Route path="/" element={<Layout />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="jobs" element={<JobsPage />} />
                <Route path="candidates" element={<Candidates />} />
                <Route path="/candidates/:jobId" element={<Candidates />} />
                {/* <Route path="notifications" element={<NotificationsPage/>}/> */}
              </Route>
            </Route>

            <Route path="/not-found" element={<PageNotFound />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        
      </AuthProvider>
    </>
  );
}

export default App;
