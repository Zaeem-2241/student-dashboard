import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    grade: "",
    subject: "",
  });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    
    const fetchStudent = async () => {
      
      try {
        const { data } = await axios.get(`/api/students/${id}`, {
          withCredentials: true,
        });
        setForm({
          name: data.name || "",
          email: data.email || "",
          age: data.age || "",
          grade: data.grade || "",
          subject: data.subject || "",
        });
      } catch (error) {
        toast.error("Failed to load student data");
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.age ||
      !form.email ||
      !form.grade ||
      !form.subject
    ) {
      return toast.error("Please fill all fields");
    }
    setSaving(true);
    try {
      await axios.put(`/api/students/${id}`, form, { withCredentials: true });
      toast.success("Student updated successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update student");
    } finally {
      setSaving(false);
    }
  };
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Loading students data...</p>
      </div>
    );
  };
  

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-lg">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Edit student</h2>
          <p className="text-sm text-gray-500 mt-1">
            Update the student details below
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/*name */}
          <div className="block text-sm font-medium text-gray-700 mb-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ali Hassan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/*email */}
          <div className="block text-sm font-medium text-gray-700 mb-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. Ali Hassan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/*age + grade */}
            <div className="block text-sm font-medium text-gray-700 mb-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="e.g. Ali Hassan"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/*grade */}
            <div className="block text-sm font-medium text-gray-700 mb-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Grade / Class
              </label>
              <input
                type="text"
                name="grade"
                value={form.grade}
                onChange={handleChange}
                placeholder="e.g. Ali Hassan"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          {/*subject */}
          <div className="block text-sm font-medium text-gray-700 mb-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="e.g. Ali Hassan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-lg
                         font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-lg
                         font-semibold hover:bg-gray-50 transition"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
