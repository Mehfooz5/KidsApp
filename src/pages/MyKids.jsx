import BottomNav from "../components/BottomNav";

export default function MyKids() {
  return (
    <div className="bg-gray-100 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white flex items-center px-4 py-3 shadow-sm">
        <span className="text-2xl text-gray-400 mr-2">←</span>
        <h2 className="text-lg font-medium">My Kids - Samy</h2>
      </div>

      {/* Profile Card */}
      <div className="mx-4 mt-4 bg-white rounded shadow overflow-hidden">
        {/* Yellow top */}
        <div className="bg-yellow-400 h-24 relative">
          <div className="w-20 h-20 bg-gray-200 rounded-full absolute -bottom-10 left-1/2 -translate-x-1/2 border-2 border-white" />
        </div>

        {/* Name & counts */}
        <div className="pt-12 pb-4 text-center">
          <p className="text-lg font-medium">Samy</p>
          <div className="flex justify-center gap-6 text-sm mt-2">
            <span>10 Following</span>
            <span>10 Follower</span>
            <span>10 Request</span>
          </div>
        </div>

        <hr />

        {/* Details */}
        <div className="p-4 space-y-6">
          {/* Languages */}
          <Section title="Languages">
            <div className="grid grid-cols-3 text-sm">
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
          </Section>

          {/* Outdoor */}
          <Section title="Outdoor">
            <p className="text-sm">Baseball &nbsp;&nbsp; Skating</p>
          </Section>

          {/* Games */}
          <Section title="Games">
            <p className="text-sm">Robolox &nbsp;&nbsp; Fortnite</p>
          </Section>

          {/* Hobbies */}
          <Section title="Hobbies">
            <p className="text-sm">
              Painting &nbsp;&nbsp; Singing &nbsp;&nbsp; Guitar
            </p>
          </Section>

          {/* Share */}
          <Section title="Samy’s Share">
            <div className="h-24 bg-gray-200 rounded" />
          </Section>
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}

/* ---------- Helper Section ---------- */

function Section({ title, children }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-medium">{title}</h3>
        <div className="w-8 h-8 bg-gray-200 flex items-center justify-center text-xl">
          +
        </div>
      </div>
      {children}
    </div>
  );
}
