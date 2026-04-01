import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Dashboard() {
  const [student, setStudent] = useState([]);
  const [loading, setloading] = useState(false);
  const [deletingId, setdeletingID] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchStudent = async () => {
    try {
      const data = await axios.get("/api/students", { withCredentials: true });
      console.log(data.data);

      setStudent(data.data);
    } catch (error) {
      toast.error("Failed to load student");
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    fetchStudent();
  }, []);
  const filtered =  
    student.filter((s) =>
      `${s.name} ${s.emal} ${s.subject}`
        .toLowerCase()
        .includes(search.toLocaleLowerCase()),
    )
  const handleDelete = async (id) => {
    if (!window.confirm("are you sure you want to delete this student?"))
      return;
    try {
      setdeletingID(id);
      await axios.delete(`/api/students/${id}`, { withCredentials: true });
      toast.success("Student deleted!");
      setStudent((prev) => prev.filter((s) => s._id !== id));
    } catch (error) {
      toast.error("Failed to delete student");
    } finally {
      setdeletingID(null);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/*header*/}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Student Records</h1>
          <p className="text-2xl font-bold text-gray-800">
            {student.length} student{student.length !== 1 ? "s" : ""} registered
          </p>
        </div>
        <button
          onClick={() => navigate("/add")}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold
                       hover:bg-blue-700 transition text-sm"
        >
          + Add Student
        </button>
        {/*search */}
        <div className="mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="search by name, email, grade or subject"
            className="w-full sm:w-80 border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* Table*/}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          {loading ? (
            <div className="py-20 text-center text-green-400 text-sm">
              Loading Student...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-gray-400 text-sm">
              {search
                ? "No student match your search. "
                : "No student yet. Add student to get started"}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-left text-xs uppercase tracking-wide">
                    <th className="px-6 py-3 font-medium">#</th>
                    <th className="px-6 py-3 font-medium">Name</th>
                    <th className="px-6 py-3 font-medium">Email</th>
                    <th className="px-6 py-3 font-medium">Age</th>
                    <th className="px-6 py-3 font-medium">Grade</th>
                    <th className="px-6 py-3 font-medium">Subject</th>
                    <th className="px-6 py-3 font-medium text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-green-100">
                  {filtered.map((student, i) => (
                    <tr
                      key={student._id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 text-gray-400">{i + 1}</td>
                      <td className="px-6 py-4 font-medium text-gray-800">
                        {student.name}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {student.email}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{student.age}</td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
                          {student.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {student.subject}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => navigate(`/edit/${student._id}`)}
                            className="text-blue-600 hover:underline text-sm font-medium"
                          >
                            Edit
                          </button>
                          <span className="text-gray-300">|</span>
                          <button
                            onClick={() => handleDelete(student._id)}
                            disabled={deletingId === student._id}
                            className="text-red-500 hover:underline text-sm font-medium
                                       disabled:opacity-40"
                          >
                            {deletingId === student._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
