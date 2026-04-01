import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { clearCredentials } from "../redux/slices/authSlice";
import { toast } from "react-toastify";

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);
  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout", {}, { withCredentials: true });

      dispatch(clearCredentials());
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      toast.error("Logout Failed");
    }
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Student Records
        </Link>

        <div className="flex items-center gap-4">
          {userInfo ? (
            <>
              <span className="text-blue-100 text-sm">Hi, {userInfo.name}</span>
              <Link
                to="/add"
                className="bg-white text-blue-600 px-4 py-1.5
                           rounded font-medium text-sm hover:bg-blue-50"
              >
                +Add Student
              </Link>

              <button
                onClick={handleLogout}
                className="text-blue-100 underline text-sm hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-blue-100 hover:text-white text-sm"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-blue-600 px-4 py-1.5
                           rounded font-medium text-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
