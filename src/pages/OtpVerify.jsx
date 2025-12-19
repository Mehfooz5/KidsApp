import { useNavigate } from "react-router-dom";

export default function Otp() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-yellow-400 overflow-hidden px-6">
      
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-28 left-0 w-60 h-60 bg-yellow-300 rounded-full opacity-60 -translate-x-1/3" />
      <div className="absolute bottom-0 right-10 w-44 h-44 bg-yellow-300 rounded-full opacity-60" />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl font-semibold"
        >
          ←
        </button>
        <h2 className="text-xl font-medium">Enter OTP</h2>
      </div>

      {/* OTP Section */}
      <div className="relative z-10 mt-20">
        {/* OTP boxes */}
        <div className="flex justify-center gap-4 mb-4">
          {[1, 2, 3, 4].map((i) => (
            <input
              key={i}
              type="text"
              maxLength="1"
              className="w-14 h-14 bg-white border border-gray-300 rounded-md text-center text-xl outline-none"
            />
          ))}
        </div>

        {/* OTP sent text */}
        <p className="text-sm mb-6 ml-4">OTP sent</p>

        {/* Resend */}
        <div className="flex justify-end mb-14">
          <button className="text-sm underline">
            Resend OTP
          </button>
        </div>

        {/* Continue button */}
        <button
          onClick={() => navigate("/home")}
          className="w-full bg-white py-4 rounded-full text-lg font-medium shadow-md"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
