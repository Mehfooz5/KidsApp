import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import MenuSheet from "./MenuSheet";

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(false);

  const tabs = [
    { label: "Home", path: "/home" },
    { label: "My child", path: "/my-child" },
    { label: "Search", path: "/search" },
    { label: "Group", path: "/my-kids" },
    { label: "Menu", path: "menu" }
  ];

  const handleLogout = () => {
    // clear auth data here later
    setOpenMenu(false);
    navigate("/login");
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-yellow-400 z-30">
        <div className="flex justify-around py-2 text-xs">
          {tabs.map(t => (
            <button
              key={t.label}
              onClick={() =>
                t.path === "menu"
                  ? setOpenMenu(true)
                  : navigate(t.path)
              }
              className={`flex flex-col items-center ${
                pathname === t.path ? "font-semibold" : ""
              }`}
            >
              <div className="w-6 h-6 mb-1 border" />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sliding Menu */}
      <MenuSheet
        open={openMenu}
        onClose={() => setOpenMenu(false)}
        onLogout={handleLogout}
      />
    </>
  );
}
