export default function MenuSheet({ open, onClose, onLogout }) {
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      {/* Bottom Sheet */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 p-4 animate-slideUp">
        {/* Handle */}
        <div className="w-12 h-1 bg-gray-300 rounded mx-auto mb-4" />

        {/* Profile */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-gray-300 rounded-full" />
          <div>
            <p className="font-semibold">Parent Name</p>
            <p className="text-sm text-gray-500">View Profile</p>
          </div>
        </div>

        {/* Menu items */}
        <div className="space-y-4">
          <MenuItem label="Edit Profile" />
          <MenuItem label="Settings" />
          <MenuItem label="Help & Support" />
          <MenuItem label="Privacy Policy" />

          <hr />

          <button
            onClick={onLogout}
            className="w-full text-left text-red-600 font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

function MenuItem({ label }) {
  return (
    <button className="w-full text-left text-gray-800 font-medium">
      {label}
    </button>
  );
}
