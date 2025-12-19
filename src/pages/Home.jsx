import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import PostCard from "../components/PostCard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen pb-24">
      {/* Header */}
      <Header title="Kids Feed" />

      {/* Post input */}
      <div className="bg-white px-4 py-3 flex gap-3 border-b">
        <div className="w-10 h-10 border rounded-full flex items-center justify-center text-gray-400">
          🙂
        </div>

        <input
          readOnly
          onClick={() => navigate("/post")}
          placeholder="Share your child’s activity today"
          className="flex-1 border rounded px-3 py-2 text-sm text-gray-600"
        />
      </div>

      {/* Group button */}
      <div className="bg-white px-4 py-3">
        <button className="bg-yellow-400 px-6 py-2 rounded-full text-sm font-medium">
          View Groups
        </button>
      </div>

      {/* Feed */}
      <PostCard
        name="Aarav’s Mom"
        time="2 hours ago"
        image
      />

      <PostCard
        name="Vihan’s Dad"
        time="5 hours ago"
        text="Vihan completed his drawing activity today 🎨 Super proud of his creativity and focus!"
      />

      <PostCard
        name="Anaya’s Mom"
        time="Yesterday"
        image
      />

      {/* Bottom navigation */}
      <BottomNav />
    </div>
  );
}
