import { useNavigate } from "react-router-dom";

export default function SetLocation() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-yellow-400 overflow-hidden">
      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 px-6 py-4">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl font-semibold"
        >
          ←
        </button>
        <h2 className="text-xl font-medium">Set your location</h2>
      </div>

      {/* Map area */}
      <div className="relative w-full h-80 bg-white flex items-center justify-center">
        {/* location pin */}
        <div className="w-10 h-10 bg-gray-300 rounded-full rotate-45 relative">
          <div className="absolute w-4 h-4 bg-gray-300 rounded-full top-3 left-3 -rotate-45" />
        </div>
      </div>

      {/* Background circles */}
      <div className="absolute bottom-24 left-0 w-64 h-64 bg-yellow-300 rounded-full opacity-60 -translate-x-1/3" />
      <div className="absolute bottom-0 right-12 w-56 h-56 bg-yellow-300 rounded-full opacity-60" />

      {/* Form */}
      <div className="relative z-10 px-6 pt-6 space-y-5">
        {/* Community Name */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Community Name
          </label>
          <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
        </div>

        {/* Address */}
        <div className="relative">
          <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
            Address
          </label>
          <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
        </div>

        {/* Pin + City */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
              Pin code
            </label>
            <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
              City
            </label>
            <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
          </div>
        </div>

        {/* State + Country */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
              State
            </label>
            <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-4 bg-yellow-400 px-2 text-sm">
              Country
            </label>
            <input className="w-full bg-transparent border-2 border-white rounded-xl px-4 py-3 outline-none" />
          </div>
        </div>

        {/* Confirm button */}
        <button
          onClick={() => navigate("/add-child")}
          className="w-full bg-white py-4 rounded-full text-lg font-medium shadow-md mt-6"
        >
          Confirm Location
        </button>
      </div>
    </div>
  );
}
