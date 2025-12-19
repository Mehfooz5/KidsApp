import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-yellow-400 flex flex-col items-center justify-center overflow-hidden px-6">
      
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-300 rounded-full opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-20 left-0 w-56 h-56 bg-yellow-300 rounded-full opacity-60 -translate-x-1/3" />
      <div className="absolute bottom-0 right-10 w-40 h-40 bg-yellow-300 rounded-full opacity-60" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        
        {/* App title */}
        <h1 className="text-4xl font-extrabold text-gray-700 mb-14 drop-shadow-md">
          Kidsapp
        </h1>

        {/* Buttons */}
        <button
          onClick={() => navigate("/login")}
          className="w-full bg-white text-black py-3 rounded-full font-medium shadow-md mb-4"
        >
          Login
        </button>

        <button
          onClick={() => navigate("/signup-details")}
          className="w-full bg-white text-black py-3 rounded-full font-medium shadow-md mb-6"
        >
          Create new account
        </button>

        {/* Explore text */}
        <p className="text-sm text-black">Explore the app</p>
      </div>
    </div>
  );
}
