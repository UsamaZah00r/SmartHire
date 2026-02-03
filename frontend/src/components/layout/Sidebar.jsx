import toast from "react-hot-toast";
import { LayoutDashboard, Network, LogOut, User, Bell } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const navLinks = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Jobs", path: "/jobs", icon: Network },
  { name: "Candidates", path: "/candidates", icon: User},
  // { name: "Notifications", path: "/notifications", icon: Bell}
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:8000/user/logout");
      localStorage.removeItem('authToken');
      console.log("logout successful!");
      toast.success("logout successfully!")
      
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("cant logout!")
    }
  };

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-white border-r border-gray-300 shadow-xl flex flex-col">
      <div className="flex items-center gap-2 px-6 py-6 border-b border-gray-300">
        <div className="h-10 w-10 flex items-center justify-center ">
          <img src="https://cdn-icons-png.flaticon.com/512/393/393790.png" alt="" />
        </div>
        <h1 className="text-xl font-semibold tracking-wide text-gray-900">
          SmartHire
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 text-gray-900">
        <ul className="space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "bg-indigo-600 text-white shadow-md"
                        : "text-gray-800 hover:bg-indigo-100 hover:text-indigo-600"
                    }`
                  }
                >
                  <Icon size={20} />
                  <span>{link.name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-4 py-4 border-t border-gray-300">
        <button
          onClick={handleLogout}
          className="flex items-center w-full gap-3 px-3 py-2 rounded-lg text-gray-800 hover:bg-red-50 hover:text-red-600 transition font-medium cursor-pointer"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
