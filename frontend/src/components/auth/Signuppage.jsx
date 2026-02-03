import React, { useState } from "react";
import { User, Mail, Lock, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios"
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
const SignupPage = () => {
  const [role, setRole] = useState("user");
  const [name,setName]=useState("")
  const[email,setEmail]=useState("")
  const [password,setPassword]=useState("")

let navigate = useNavigate()
  const handleSubmit = (event) => {
        event.preventDefault();

        const signIN = {
            name,
            email,
            role,
            password
        };

        
        axios
            .post("http://localhost:8000/user/signIn", signIN)
            .then(() => {
                console.log("signup successfully!");
                toast.success("signu successfully!")
                navigate("/login")
            })
            .catch((err) => {
                console.log(err);
                toast.error("signup failed!")
                
            });
    };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-lg shadow-md p-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Create Your Account</h2>
          <p className="mt-1 text-sm text-gray-500">
            Register to access job opportunities
          </p>
        </div>

        {/* Form */}
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
              <input
              onChange={(e)=>setName(e.target.value)}
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your full name"
                className="block w-full rounded-md border border-gray-300 px-10 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
              <input
              onChange={(e)=>setEmail(e.target.value)}
                id="email"
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="block w-full rounded-md border border-gray-300 px-10 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
              <input
              onChange={(e)=>setPassword(e.target.value)}
                id="password"
                name="password"
                type="password"
                required
                placeholder="Enter your password"
                className="block w-full rounded-md border border-gray-300 px-10 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Role
            </label>
            <div className="relative">
              <BriefcaseBusiness className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
              <select
                id="role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="block w-full rounded-md border border-gray-300 bg-white px-10 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="user">User</option>
                <option value="company">Recruiter</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-md bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
