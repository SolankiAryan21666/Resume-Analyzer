import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/landing/Navbar";
import api from "../services/api";

const Register = () => {
  const navigate = useNavigate();

  // Registration form fields
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // Store API error message
  const [error, setError] = useState("");

  // Update input field
  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  // Submit registration form
  const handleSubmit = async (event) => {
    // Prevent page reload
    event.preventDefault();

    setLoading(true);

    setError("");

    try {
      // Register new user
      await api.post("/auth/register", formData);

      // Redirect to login page
      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Registration Failed.");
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
          className="
            w-full 
            max-w-lg 
            rounded-3xl
            border
          border-slate-200
          bg-white
            p-8
            shadow-lg
          "
        >
          <h1 className="text-3xl font-bold mb-5 text-center">
            Create Your Account
          </h1>

          <p className="mt-2 mb-8 text-center text-gray-600">
            Create your ResumeIQ account and start improving your resume.
          </p>

          <label className="block mb-2 font-medium text-gray-700">Name</label>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            autoComplete="name"
            className={inputClass}
            onChange={handleChange}
          />

          <label className="block mb-2 font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={formData.email}
            className={inputClass}
            onChange={handleChange}
          />

          <label className="block mb-2 font-medium text-gray-700">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Enter your password"
            autoComplete="new-password"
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
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?
            <Link
              to="/login"
              className="ml-1 font-semibold text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </section>
    </>
  );
};

export default Register;
