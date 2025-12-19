import Header from "../components/Header";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen pb-24">
      {/* Header */}
      <Header title="Profile" />

      {/* Profile Card */}
      <div className="mx-4 mt-6 bg-white rounded shadow overflow-hidden">
        {/* Yellow top */}
        <div className="bg-yellow-400 h-24 relative">
          <div className="w-24 h-24 bg-gray-200 rounded-full absolute -bottom-12 left-1/2 -translate-x-1/2 border-4 border-white" />
        </div>

        {/* Info */}
        <div className="pt-16 pb-6 text-center">
          <h2 className="text-lg font-medium">Parent Name</h2>
          <p className="text-sm text-gray-500">parent@email.com</p>
        </div>
      </div>

      {/* Details */}
      <div className="mx-4 mt-6 bg-white rounded shadow p-4 space-y-4">
        <ProfileRow label="Phone Number" value="+91 9876543210" />
        <ProfileRow label="Location" value="Bangalore, India" />
        <ProfileRow label="Community" value="Green Valley" />
      </div>

      {/* Actions */}
      <div className="mx-4 mt-8 space-y-4">
        <button className="w-full bg-white py-4 rounded-full font-medium shadow">
          Edit Profile
        </button>

        <button
          onClick={() => navigate("/logout")}
          className="w-full bg-red-100 text-red-600 py-4 rounded-full font-medium"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

/* ---------- Helper Row ---------- */
function ProfileRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
