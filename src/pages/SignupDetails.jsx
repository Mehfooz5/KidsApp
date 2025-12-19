import { useNavigate } from "react-router-dom";

export default function SignupDetails() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-yellow-400 overflow-hidden px-6 py-6">
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-300 rounded-full opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-24 left-0 w-64 h-64 bg-yellow-300 rounded-full opacity-60 -translate-x-1/3" />
      <div className="absolute bottom-0 right-12 w-48 h-48 bg-yellow-300 rounded-full opacity-60" />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="text-2xl font-semibold">
          ←
        </button>
      </div>

      {/* Form */}
      <div className="relative z-10 space-y-6">
        {/* Your Name */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Your Name
          </label>
          <input
            className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            email ID
          </label>
          <input
            className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Set your password
          </label>
          <input
            type="password"
            className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none"
          />
        </div>

        {/* Biometric toggle */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg">
            Enable Biometric &amp; Screen locks
          </span>
          <div className="w-12 h-7 bg-white rounded-full relative">
            <div className="w-6 h-6 bg-gray-300 rounded-full absolute top-0.5 left-0.5" />
          </div>
        </div>

        {/* ID Proof */}
        <div className="pt-4">
          <h3 className="text-lg mb-3">Your ID Proof</h3>

          {/* Document Type */}
          <div className="relative mb-4">
            <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
              Document Type
            </label>
            <div className="flex items-center border-2 border-white rounded-xl px-4 py-3">
              <span className="flex-1 text-gray-700"> </span>
              <span className="text-xl">⌄</span>
            </div>
          </div>

          {/* Document Number */}
          <div className="relative mb-4">
            <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
              Document Number
            </label>
            <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
          </div>

          {/* Upload */}
          <div className="flex items-center border-2 border-white rounded-xl overflow-hidden">
            <div className="bg-white px-6 py-3 text-lg">Upload</div>
            <div className="flex-1" />
          </div>
        </div>

        {/* Where did you hear */}
        <div className="relative mt-6">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Where did you here about us
          </label>
          <div className="flex items-center border-2 border-white rounded-xl px-4 py-3">
            <span className="flex-1 text-gray-700">Select</span>
            <span className="text-xl">⌄</span>
          </div>
        </div>

        {/* Continue */}
        <button
          onClick={() => navigate("/set-location")}
          className="w-full bg-white py-4 rounded-full text-lg font-medium shadow-md mt-8"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
