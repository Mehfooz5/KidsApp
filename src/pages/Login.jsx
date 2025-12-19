import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-yellow-400 overflow-hidden px-6">
      
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-24 left-0 w-60 h-60 bg-yellow-300 rounded-full opacity-60 -translate-x-1/3" />
      <div className="absolute bottom-0 right-12 w-44 h-44 bg-yellow-300 rounded-full opacity-60" />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-2 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl font-semibold"
        >
          ←
        </button>
        <h2 className="text-xl font-medium">Login</h2>
      </div>

      {/* Form */}
      <div className="relative z-10 mt-24">
        {/* Phone / Email */}
        <div className="mb-8">
          <label className="block text-sm mb-2">
            Enter phone number or email ID
          </label>
          <input
            type="text"
            className="w-full bg-transparent border-b border-black outline-none py-1"
          />
        </div>

        {/* Password */}
        <div className="mb-14">
          <label className="block text-sm mb-2">
            Enter password
          </label>
          <input
            type="password"
            className="w-full bg-transparent border-b border-black outline-none py-1"
          />
        </div>

        {/* Continue Button */}
        <button
          onClick={() => navigate("/otp")}
          className="w-full bg-white py-4 rounded-full text-lg font-medium shadow-md"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
