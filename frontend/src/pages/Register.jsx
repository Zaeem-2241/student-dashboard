import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { setCredentials } from "../redux/slices/authSlice";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      return toast.error("Please fill all fields!");
    }
    if (form.password.length < 6) {
      return toast.error("Password must be atleast 6 characters");
    }

    try {
      setLoading(true);
      const { data } = await axios.post("/api/auth/register", form, {
        withCredentials: true,
      });

      dispatch(setCredentials(data));
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="ali hassan"
              className="w-full border border-gray-300 rounded-lg px-4
                         py-2.5 focus:outline-none focus:ring-2
                         focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="ali@gmail.com"
              className="w-full border border-gray-300 rounded-lg px-4
                         py-2.5 focus:outline-none focus:ring-2
                         focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Min 6 characters"
              className="w-full border border-gray-300 rounded-lg px-4
                         py-2.5 focus:outline-none focus:ring-2
                         focus:ring-blue-500"
            />
          </div>
          <button 
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg
                       font-semibold hover:bg-blue-700 disabled:opacity-50
                       transition"
          >
            {loading ? "Creating account" : "Register"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
            Already have an account{" "}
            <Link to='/login'
            className="text-blue-600 font-medium hover:underline"
            >
                Login here
            </Link>
        </p>
      </div>
    </div>
  );
}
