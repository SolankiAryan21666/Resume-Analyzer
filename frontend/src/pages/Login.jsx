import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import Navbar from "../components/landing/Navbar";
import useAuth from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();

  // Access authentication functions
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // Login form fields
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Update input field
  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    // Prevent page reload
    event.preventDefault();

    // Show loading state
    setLoading(true);

    // Clear previous error
    setError("");

    try {
      // Authenticate user
      const response = await api.post("/auth/login", formData);

      // Save user session
      login(response.data.token, response.data.user);

      // Redirect after login
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Login Failed.");
    } finally {
      // Hide loading state
      setLoading(false);
    }
  };

  // Shared input styles
  const inputClass =
    "w-full rounded-xl border border-slate-300 px-4 py-3 mb-5 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center px-6 py-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-lg"
        >
          <h1 className="text-3xl font-bold mb-5 text-center">Welcome Back</h1>

          <p className="mt-2 mb-8 text-center text-gray-600">
            Sign in to continue analyzing your resumes.
          </p>

          <label className="block mb-2 font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            className={inputClass}
          />

          <label className="block mb-2 font-medium text-gray-700">
            Password
          </label>

          <input
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={formData.password}
            className={inputClass}
            onChange={handleChange}
          />
          {error && (
            <div className="mb-5 rounded-xl bg-red-50 border border-red-200 p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            disabled={loading}
            className="
            bg-blue-600 
            text-white w-full
              rounded-xl
              py-3
              font-semibold
              shadow-lg
              transition-all
              duration-300
            hover:bg-blue-700
              hover:shadow-xl
            disabled:bg-gray-400
            "
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?
            <Link
              to="/register"
              className="ml-1 font-semibold text-blue-600 hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </section>
    </>
  );
};

export default Login;
