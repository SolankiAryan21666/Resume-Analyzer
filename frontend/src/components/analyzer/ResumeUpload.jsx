import { useRef, useState } from "react";
import { FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { uploadResume } from "../../services/api";

const ResumeUpload = () => {
  const inputRef = useRef(null);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);

  const [error, setError] = useState("");

  const handleBrowseClick = () => {
    inputRef.current.click();
  };

  const validateFile = (file) => {
    if (!file) {
      return;
    }

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Maximum file size is 5 MB.");
      return false;
    }

    setError("");

    return true;
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!validateFile(file)) {
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();

    const file = event.dataTransfer.files[0];

    if (!validateFile(file)) {
      return;
    }

    setSelectedFile(file);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const removeFile = () => {
    setSelectedFile(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select a PDF file.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();

      formData.append("resume", selectedFile);

      const response = await uploadResume(formData);

      localStorage.setItem("resumeId", response.data.data._id);

      navigate("/job-description");
    } catch (error) {
      console.error(error);

      setError(error.response?.data?.message || "Resume upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="rounded-[32px] border-2 border-dashed border-slate-300 bg-white px-10 py-8 shadow-lg transition-all duration-300 hover:border-blue-600 hover:shadow-xl text-center"
      >
        <FileText
          className="mx-auto text-blue-600 rounded-full bg-blue-50 p-5"
          size={80}
        />

        <h2 className="mt-3 text-2xl font-bold text-slate-900">
          Upload Your Resume
        </h2>

        <p className="mt-2 text-base  text-slate-600">
          Drag & Drop your PDF resume here
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Maximum size 5 MB • PDF only
        </p>

        <p className="my-3 text-slate-500 font-medium">OR</p>

        <button
          type="button"
          onClick={handleBrowseClick}
          className="
            inline-flex
            items-center
            gap-2
          bg-blue-600
          hover:bg-blue-700
            hover:-translate-y-1
          text-white
            font-semibold
            px-6
            py-3
            rounded-xl
            shadow-md
            hover:shadow-xl
            transition-all
            duration-300
          "
        >
          📂 Browse Resume
        </button>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          hidden
          onChange={handleFileChange}
        />
      </div>

      {selectedFile && (
        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-2xl border bg-white p-5 shadow-sm">
          <div>
            <p className="font-semibold">{selectedFile.name}</p>

            <p className="text-sm text-gray-600">
              {(selectedFile.size / 1024).toFixed(2)} KB
            </p>
          </div>

          <button
            onClick={removeFile}
            className="border border-red-300 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-5 py-2.5 font-medium rounded-lg transition-all duration-300"
          >
            Remove
          </button>
        </div>
      )}

      <div className="mt-5 text-center">
        <button
          onClick={handleUpload}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-9 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:bg-gray-400"
        >
          {loading ? "Uploading..." : "Analyze Resume →"}
        </button>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-red-700 font-medium">{error}</p>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
