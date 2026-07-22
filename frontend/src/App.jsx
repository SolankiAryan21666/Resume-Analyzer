import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ProtectedRoute from "./routes/ProtectedRoute";
import NotFound from "./pages/NotFound";
import JobDescription from "./pages/JobDescription";

const App = () => {
  return (
    <Routes>
      // Public Pages
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      // Protected Pages (Requires Authentication)
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analyzer"
        element={
          <ProtectedRoute>
            <ResumeAnalyzer />
          </ProtectedRoute>
        }
      />
      <Route
        path="/job-description"
        element={
          <ProtectedRoute>
            <JobDescription />
          </ProtectedRoute>
        }
      />
      // Catch all unknown routes
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
