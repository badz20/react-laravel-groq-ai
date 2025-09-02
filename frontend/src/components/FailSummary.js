import React, { useState } from "react";
import axios from "axios";

export default function FileSummary() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await axios.post("http://127.0.0.1:8000/api/files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // ✅ Display AI summary
      setSummary(res.data.file.summary);

    } catch (err) {
      console.error(err);
      setSummary("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Upload File for AI Summary</h2>

      <form onSubmit={handleUpload}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 mb-2 block"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {loading ? "Processing..." : "Upload & Summarize"}
        </button>
      </form>

      {summary && (
        <div className="mt-4 p-3 border rounded bg-gray-100">
          <h3 className="font-semibold">AI Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}
