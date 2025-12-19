export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        w-full
        bg-white
        py-4
        rounded-full
        text-lg
        font-medium
        shadow-md
      "
    >
      {children}
    </button>
  );
}
