import React, { useState, useEffect, useRef } from "react";
import { UserRoundPen, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

function UserHeader() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const links = [
    { label: "Home", to: "/" },
    { label: "Jobs", to: "/alljobs" },
    { label: "Our Team", to: "/team" },
    { label: "Contact Us", to: "/contact" },
  ];

  useEffect(() => {
    // close menu on resize to larger screens
    function onResize() {
      if (window.innerWidth >= 768 && open) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    // close when clicking outside
    function onClick(e) {
      if (open && menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <header className="sticky top-0 z-10 bg-blue-600 text-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <h1 className="font-bold text-lg">SmartHire</h1>
          </div>

          {/* desktop nav */}
          <nav className="hidden md:flex md:items-center md:gap-6">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => navigate(l.to)}
                className="font-medium hover:underline cursor-pointer"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block cursor-pointer" onClick={() => navigate("/profile")}>
              <UserRoundPen />
            </div>

            {/* mobile menu button */}
            <div className="md:hidden" ref={menuRef}>
              <button
                onClick={() => setOpen((s) => !s)}
                aria-controls="mobile-menu"
                aria-expanded={open}
                className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-500 focus:outline-none cursor-pointer"
              >
                <span className="sr-only">Open main menu</span>
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* mobile dropdown */}
      {open && (
        <div id="mobile-menu" className="md:hidden bg-white text-blue-600 shadow">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => {
                  navigate(l.to);
                  setOpen(false);
                }}
                className="w-full text-left block px-3 py-2 rounded-md font-medium hover:bg-blue-50"
              >
                {l.label}
              </button>
            ))}

            <div className="border-t border-blue-100 mt-2 pt-2">
              <button
                onClick={() => {
                  navigate("/profile");
                  setOpen(false);
                }}
                className="w-full text-left block px-3 py-2 rounded-md font-medium hover:bg-blue-50"
              >
                Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default UserHeader;