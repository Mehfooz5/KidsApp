import { useNavigate } from "react-router-dom";

export default function AddChild() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-yellow-400 overflow-hidden px-6 py-6">
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-300 rounded-full opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-24 left-0 w-64 h-64 bg-yellow-300 rounded-full opacity-60 -translate-x-1/3" />
      <div className="absolute bottom-0 right-12 w-56 h-56 bg-yellow-300 rounded-full opacity-60" />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl font-semibold"
        >
          ←
        </button>
        <h2 className="text-xl font-medium">Add Child</h2>
      </div>

      {/* Form */}
      <div className="relative z-10 space-y-6">
        {/* Child name */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Child’s Name
          </label>
          <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
        </div>

        <p className="text-sm">
          Your chile name will kept confidential, only initial will be displayed
        </p>

        {/* Gender */}
        <div>
          <p className="mb-2 text-lg">Gender</p>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-white rounded-lg border border-white">
              Girl
            </button>
            <button className="px-6 py-2 bg-yellow-300 rounded-lg text-gray-600">
              Boy
            </button>
          </div>
        </div>

        {/* Age */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Age
          </label>
          <div className="flex items-center border-2 border-white rounded-xl px-4 py-3">
            <span className="flex-1" />
            <span className="text-xl">⌄</span>
          </div>
        </div>

        {/* School */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            School
          </label>
          <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
        </div>

        {/* Grade */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Grade
          </label>
          <div className="flex items-center border-2 border-white rounded-xl px-4 py-3">
            <span className="flex-1" />
            <span className="text-xl">⌄</span>
          </div>
        </div>

        {/* Upload Parent-Child Photo */}
        <div>
          <p className="mb-2 text-lg">Upload Parent - Child Photo</p>
          <div className="flex items-center border-2 border-white rounded-xl overflow-hidden">
            <div className="bg-white px-6 py-3 text-lg">Upload</div>
            <div className="flex-1" />
          </div>
        </div>

        {/* Upload Child ID */}
        <div>
          <p className="mb-2 text-lg">Upload - Child’s ID Proof</p>
          <div className="flex items-center border-2 border-white rounded-xl overflow-hidden">
            <div className="bg-white px-6 py-3 text-lg">Upload</div>
            <div className="flex-1" />
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={() => navigate("/home")}
          className="w-full bg-white py-4 rounded-full text-lg font-medium shadow-md mt-8"
        >
          Add My Child
        </button>
      </div>
    </div>
  );
}
