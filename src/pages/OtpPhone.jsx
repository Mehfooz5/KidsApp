import { useNavigate } from "react-router-dom";

export default function OtpPhone() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-yellow-400 overflow-hidden px-6">
      
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-28 left-0 w-60 h-60 bg-yellow-300 rounded-full opacity-60 -translate-x-1/3" />
      <div className="absolute bottom-0 right-10 w-44 h-44 bg-yellow-300 rounded-full opacity-60" />

      {/* Header */}
      <div className="relative z-10 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl font-semibold"
        >
          ←
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-24">
        {/* Phone input */}
        <div className="flex items-center gap-3 border-b border-black pb-1 mb-2">
          <span className="text-sm flex items-center gap-1">
            +91 <span className="text-xs">⌄</span>
          </span>
          <input
            type="tel"
            placeholder="Enter phone number"
            className="flex-1 bg-transparent outline-none text-sm placeholder-black"
          />
        </div>

        {/* Helper text */}
        <p className="text-xs mb-14">
          OTP will be sent to this number for confirmation
        </p>

        {/* Continue button */}
        <button
          onClick={() => navigate("/otp-verify")}
          className="w-full bg-white py-4 rounded-full text-lg font-medium shadow-md"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
