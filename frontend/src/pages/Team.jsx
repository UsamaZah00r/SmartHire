import React from 'react';
import { Github, Linkedin, Mail, Code } from 'lucide-react';

function Team() {
  const teamMembers = [
    {
      name: "Usama Zahoor",
      role: "MERN Stack Intern",
      company: "Maaz Informatics",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      skills: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
      bio: "Passionate about building scalable web applications with modern technologies. Enthusiastic learner with strong problem-solving skills.",
      social: {
        github: "#",
        linkedin: "#",
        email: "usama@example.com"
      }
    },
    {
      name: "Saqib Hussain",
      role: "MERN Stack Intern",
      company: "Maaz Informatics",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      skills: ["React", "Node.js", "MongoDB", "Express", "TypeScript"],
      bio: "Focused on creating efficient and maintainable code. Experienced in full-stack development and modern web technologies.",
      social: {
        github: "#",
        linkedin: "#",
        email: "saqib@example.com"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the talented MERN Stack developers interning at Maaz Informatics, 
            dedicated to building innovative web solutions.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Profile Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
                <div className="flex items-center space-x-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 rounded-full border-4 border-white border-opacity-20"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="text-blue-100">{member.role}</p>
                    <p className="text-blue-200 text-sm">{member.company}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Bio */}
                <p className="text-gray-600 mb-6 leading-relaxed">{member.bio}</p>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                    <Code size={16} className="mr-2 text-blue-600" />
                    Skills & Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-4 pt-4 border-t border-gray-100">
                  <a
                    href={member.social.github}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                    title="GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={member.social.linkedin}
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href={`mailto:${member.social.email}`}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Company Info */}
        <div className="text-center mt-16 bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Maaz Informatics</h2>
          <p className="text-gray-600 leading-relaxed">
            Maaz Informatics is a technology company dedicated to nurturing young talent 
            and building cutting-edge software solutions. Our internship program provides 
            hands-on experience with modern technologies like the MERN stack, helping 
            aspiring developers grow into professional software engineers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;