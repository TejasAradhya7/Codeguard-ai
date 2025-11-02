import React, { useState } from "react";
import { Upload, Trash2, FileCode, TrendingUp, Brain } from "lucide-react";

export default function App() {
  const [files, setFiles] = useState<{ name: string; size: number }[]>([]);
  const [results, setResults] = useState<any>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // 🟢 Upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploaded = Array.from(e.target.files || []).map((file) => ({
      name: file.name,
      size: file.size,
    }));
    setFiles((prev) => [...prev, ...uploaded]);
  };

  // 🟢 Clear uploads
  const handleClear = () => setFiles([]);

  // 🟢 Fake analysis for demo
  const analyzeSubmissions = async () => {
    if (files.length < 2) return;
    setAnalyzing(true);

    setTimeout(() => {
      const fakeResults = {
        summary: {
          totalFiles: files.length,
          similarity: Math.floor(Math.random() * 30) + 60,
        },
        aiDetection: files.map((f) => ({
          file: f.name,
          aiScore: Math.floor(Math.random() * 40) + 60,
        })),
      };
      setResults(fakeResults);
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* 🧠 Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Brain className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              CodeGuard AI
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            AI-Powered Plagiarism & Code Similarity Detector
          </p>
        </div>

        {/* 🗂️ Upload Section */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-300 rounded-xl p-8 cursor-pointer hover:bg-indigo-50 transition-all">
            <Upload className="w-10 h-10 text-indigo-600 mb-2" />
            <span className="font-semibold text-gray-700">Upload Code Files</span>
            <input type="file" multiple onChange={handleFileUpload} className="hidden" />
          </label>

          {files.length > 0 && (
            <div className="mt-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                  <FileCode className="w-4 h-4" /> Uploaded ({files.length})
                </h3>
                <button
                  onClick={handleClear}
                  className="text-red-600 flex items-center gap-1 text-sm hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" /> Clear
                </button>
              </div>
              <ul className="max-h-40 overflow-y-auto space-y-2">
                {files.map((f, i) => (
                  <li
                    key={i}
                    className="bg-indigo-50 px-3 py-2 rounded-md text-sm flex justify-between"
                  >
                    <span>{f.name}</span>
                    <span className="text-gray-500">{(f.size / 1024).toFixed(1)} KB</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 🔍 Analyze Button */}
        <button
          onClick={analyzeSubmissions}
          disabled={analyzing || files.length < 2}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2 shadow-lg"
        >
          {analyzing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Analyzing...
            </>
          ) : (
            <>
              <TrendingUp className="w-5 h-5" />
              {files.length < 2 ? "Upload at least 2 files" : "Analyze Submissions"}
            </>
          )}
        </button>

        {/* 📊 Results */}
        {results && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <h2 className="text-xl font-bold text-gray-700 mb-2">Analysis Summary</h2>
              <p className="text-gray-600">Total Files: {results.summary.totalFiles}</p>
              <p className="text-indigo-600 font-semibold text-lg">
                Average Similarity: {results.summary.similarity}%
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-bold text-gray-700 mb-4">AI Detection Scores</h2>
              <ul className="space-y-2">
                {results.aiDetection.map((d: any, i: number) => (
                  <li
                    key={i}
                    className="flex justify-between bg-indigo-50 px-4 py-2 rounded-lg text-sm"
                  >
                    <span>{d.file}</span>
                    <span className="text-indigo-700 font-semibold">{d.aiScore}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
