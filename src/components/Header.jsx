import { useNavigate } from "react-router-dom";

export default function Header({ title }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white flex items-center justify-between px-4 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl text-yellow-400"
        >
          ←
        </button>
        <h1 className="text-lg font-medium">{title}</h1>
      </div>

      <span className="text-2xl text-yellow-400">🔔</span>
    </div>
  );
}
