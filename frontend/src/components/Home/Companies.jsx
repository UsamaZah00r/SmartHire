import React from "react";
import { Facebook, Twitter, Youtube, Twitch } from "lucide-react";

function Companies() {
  const items = [
    { icon: <Facebook size={40} strokeWidth={1} />, bg: "bg-blue-600" },
    { icon: <Twitter size={40} strokeWidth={1.2} />, bg: "bg-blue-500" },
    { icon: <Youtube size={40} strokeWidth={1.2} />, bg: "bg-red-600" },
    { icon: <Twitch size={40} strokeWidth={1.2} />, bg: "bg-purple-500" },
  ];

  return (
    <section className="py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center">
          {items.map((it, idx) => (
            <div key={idx} className={`${it.bg} text-white p-6 rounded-full flex items-center justify-center w-28 h-28`}>{it.icon}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Companies;