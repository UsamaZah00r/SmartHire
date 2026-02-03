import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { RichTextEditor } from "@mantine/tiptap";
import { useEditor } from "@tiptap/react";
import Highlight from "@tiptap/extension-highlight";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Superscript from "@tiptap/extension-superscript";
import SubScript from "@tiptap/extension-subscript";
import "@mantine/core/styles.css";
import "@mantine/tiptap/styles.css";

const CreateJobs = ({ mode = "create", jobData = null, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    location: "",
    employment_type: "",
    category: "",
    qualification: "",
    salaryType: "range",
    salaryMin: "",
    salaryMax: "",
    salaryLabel: "",
    expMin: "",
    expMax: "",
    apply_start_date: "",
    expiry_date: "",
  });

  const editor = useEditor({
    extensions: [
      StarterKit,
      Highlight,
      Superscript,
      SubScript,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    onUpdate: ({ editor }) => {
      setFormData((prev) => ({ ...prev, description: editor.getHTML() }));
    },
    content: "",
  });

  useEffect(() => {
    if (mode === "edit" && jobData) {
      setFormData({
        title: jobData.title || "",
        description: jobData.description || "",
        category: jobData.category || "",
        qualification: jobData.qualification || "",
        requirements: jobData.requirements?.join(", ") || "",
        location: jobData.location || "",
        employment_type: jobData.employment_type || "",
        salaryType: jobData.salary?.type || "range",
        salaryMin: jobData.salary?.min || "",
        salaryMax: jobData.salary?.max || "",
        salaryLabel: jobData.salary?.label || "",
        expMin: jobData.experience?.min || "",
        expMax: jobData.experience?.max || "",
        apply_start_date: jobData.apply_start_date?.slice(0, 10) || "",
        expiry_date: jobData.expiry_date?.slice(0, 10) || "",
      });

      if (editor) editor.commands.setContent(jobData.description || "");
    }
  }, [jobData, mode, editor]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const payload = {
      title: formData.title,
      description: formData.description,
      requirements: formData.requirements.split(",").map((r) => r.trim()),
      location: formData.location,
      employment_type: formData.employment_type,

      category: formData.category,
      qualification: formData.qualification,

      salary:
        formData.salaryType === "range"
          ? {
              type: "range",
              min: Number(formData.salaryMin),
              max: Number(formData.salaryMax),
            }
          : { type: "label", label: formData.salaryLabel },

      experience: {
        min: Number(formData.expMin),
        max: formData.expMax ? Number(formData.expMax) : null,
      },

      apply_start_date: formData.apply_start_date,
      expiry_date: formData.expiry_date,
    };

    try {
      if (mode === "edit") {
        await axios.put(`http://localhost:8000/jobs/${jobData._id}`, payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        toast.success("Job updated successfully");
      } else {
        await axios.post("http://localhost:8000/jobs", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Job created successfully");
      }

      if (onSuccess) onSuccess();
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.msg || "Failed to save job");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col md:flex-row md:gap-5 gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium">Job Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium">
              Skills (comma separated)
            </label>
            <input
              type="text"
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              className="border border-gray-300 rounded-md w-full p-1"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Description</label>
          <RichTextEditor editor={editor}>
            <RichTextEditor.Toolbar>
              <RichTextEditor.ControlsGroup>
                <RichTextEditor.Bold />
                <RichTextEditor.Italic />
                <RichTextEditor.Underline />
                <RichTextEditor.Strikethrough />
                <RichTextEditor.ClearFormatting />
              </RichTextEditor.ControlsGroup>

              <RichTextEditor.ControlsGroup>
                <RichTextEditor.H1 />
                <RichTextEditor.H2 />
                <RichTextEditor.H3 />
              </RichTextEditor.ControlsGroup>

              <RichTextEditor.ControlsGroup>
                <RichTextEditor.AlignLeft />
                <RichTextEditor.AlignCenter />
                <RichTextEditor.AlignRight />
                <RichTextEditor.AlignJustify />
              </RichTextEditor.ControlsGroup>

              <RichTextEditor.ControlsGroup>
                <RichTextEditor.Highlight />
                <RichTextEditor.Subscript />
                <RichTextEditor.Superscript />
              </RichTextEditor.ControlsGroup>
            </RichTextEditor.Toolbar>

            <RichTextEditor.Content />
          </RichTextEditor>
        </div>

        <div className="flex flex-col md:flex-row md:gap-5 gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Software Development"
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium">Qualification</label>
            <select
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              className="border border-gray-300 rounded-md w-full p-1"
              required
            >
              <option value="">Select Qualification</option>
              <option value="Matric">Matric</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Bachelors">Bachelors</option>
              <option value="Masters">Masters</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:gap-5 gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium">Employment Type</label>
            <select
              name="employment_type"
              value={formData.employment_type}
              onChange={handleChange}
              className="border border-gray-300 rounded-md w-full p-1"
              required
            >
              <option value="">Select Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Salary Type</label>
          <select
            name="salaryType"
            value={formData.salaryType}
            onChange={handleChange}
            className="border border-gray-300 rounded-md w-full p-1"
          >
            <option value="type">Select Type</option>
            <option value="range">Salary Range</option>
            <option value="label">Market Competitive</option>
          </select>
        </div>

        {formData.salaryType === "range" ? (
          <div className="flex gap-4">
            <input
              type="number"
              name="salaryMin"
              value={formData.salaryMin}
              onChange={handleChange}
              placeholder="Min Salary"
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
            <input
              type="number"
              name="salaryMax"
              value={formData.salaryMax}
              onChange={handleChange}
              placeholder="Max Salary"
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
          </div>
        ) : (
          <input
            type="text"
            name="salaryLabel"
            value={formData.salaryLabel}
            onChange={handleChange}
            placeholder="Market Competitive / Confidential"
            className="border border-gray-300 rounded-md w-full p-1"
            required
          />
        )}

        <div>
          <label className="block text-sm font-medium">Experience</label>
          <div className="flex gap-4">
            <input
              type="number"
              name="expMin"
              value={formData.expMin}
              onChange={handleChange}
              placeholder="Min (months)"
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
            <input
              type="number"
              name="expMax"
              value={formData.expMax}
              onChange={handleChange}
              placeholder="Max (optional)"
              className="border border-gray-300 rounded-md w-full p-1"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium">
              Apply Start Date
            </label>
            <input
              type="date"
              name="apply_start_date"
              value={formData.apply_start_date}
              onChange={handleChange}
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium">Expiry Date</label>
            <input
              type="date"
              name="expiry_date"
              value={formData.expiry_date}
              onChange={handleChange}
              className="border border-gray-300 rounded-md w-full p-1"
              required
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-indigo-600 text-white py-2 px-6 rounded-lg hover:bg-indigo-700"
          >
            {mode === "edit" ? "Update Job" : "Post Job"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateJobs;
