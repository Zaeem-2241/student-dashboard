import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { setCredentials } from "../redux/slices/authSlice";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setloading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      return toast.error("Please fill all fields...");
    }
    try {
      setloading(true);
      const data = await axios.post("api/auth/login", form, {
        withCredentials: true,
      });
      dispatch(setCredentials(data.data));
      toast.success(`Welcome back, ${data.name}`);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setloading(false);
    }
  };
  return (
    <div
      className="min-h-screen bg-gray-50 flex items-center
                    justify-center px-4"
    >
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Welcome Back
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              placeholder="your email addrsss..."
              onChange={handleChange}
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
              placeholder="your password..."
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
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
            {loading ? "logging in..." : "Login"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
         No account?{" "}
         <Link to="/register"
         className="text-blue-600 font-medium hover:underline"
         >
            Register here
         </Link>
        </p>
      </div>
    </div>
  );
}
