import Header from "../components/Header";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function PostActivity() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <Header title="Post Activity" />

      <div className="px-4 py-6 space-y-6">
        {/* Interest dropdown */}
        <div className="border rounded px-4 py-3 flex justify-between items-center text-gray-600">
          <span>Interest</span>
          <span className="text-xl">⌄</span>
        </div>

        {/* Textarea */}
        <textarea
          className="w-full border rounded p-4 text-sm h-40 focus:outline-none"
          placeholder="Write about the activity"
        />

        {/* Upload text */}
        <p className="text-sm text-gray-700">Upload</p>

        {/* Post button */}
        <div className="pt-10">
          <button
            onClick={() => navigate("/home")}
            className="w-full bg-yellow-400 py-4 rounded-full text-lg font-medium"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
