import BottomNav from "../components/BottomNav";

export default function MyChild() {
  return (
    <div className="bg-gray-100 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white flex items-center justify-between px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-2xl text-yellow-400">←</span>
          <h2 className="text-xl font-medium">My Child</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-7 h-7 border rounded flex items-center justify-center text-lg">
            +
          </div>
          <span className="text-2xl text-yellow-400">🔔</span>
        </div>
      </div>

      {/* Child Card 1 */}
      <div className="mx-4 mt-4 bg-white rounded shadow">
        {/* Yellow header */}
        <div className="bg-yellow-400 h-24 relative">
          <div className="w-20 h-20 bg-gray-200 rounded-full absolute -bottom-10 left-1/2 -translate-x-1/2 border-2 border-white" />
        </div>

        <div className="pt-12 pb-4 text-center">
          <p className="text-lg font-medium">Samy</p>
          <div className="flex justify-center gap-6 text-sm mt-1">
            <span>10 Following</span>
            <span>10 Follower</span>
          </div>
        </div>

        <hr />

        <div className="p-4">
          <h3 className="font-medium mb-3">Languages</h3>

          <div className="grid grid-cols-3 text-sm mb-6">
            <div>
              <p className="font-medium">Speak</p>
              <p>English</p>
            </div>
            <div>
              <p className="font-medium">Read</p>
              <p>Yes</p>
            </div>
            <div>
              <p className="font-medium">Write</p>
              <p>Yes</p>
            </div>
          </div>

          <h3 className="font-medium mb-2">Outdoor</h3>
          <p className="text-sm">Baseball &nbsp;&nbsp; Skating</p>
        </div>
      </div>

      {/* Child Card 2 (partial like image) */}
      <div className="mx-4 mt-6 bg-white rounded shadow">
        <div className="bg-yellow-400 h-24 relative">
          <div className="w-20 h-20 bg-gray-200 rounded-full absolute -bottom-10 left-1/2 -translate-x-1/2 border-2 border-white" />
        </div>

        <div className="pt-12 pb-4 text-center">
          <p className="text-lg font-medium">Hola</p>
          <div className="flex justify-center gap-6 text-sm mt-1">
            <span>10 Following</span>
            <span>10 Follower</span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
