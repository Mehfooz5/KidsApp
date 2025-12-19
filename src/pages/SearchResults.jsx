import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

export default function SearchResults() {
  const results = [
    {
      name: "JK",
      age: "10 Years",
      languages: "Kannada, English",
      hobbies: "Video Games, Toys",
      lookingFor: "Like to play video games",
    },
    {
      name: "GS",
      age: "12 Years",
      languages: "Kannada, English",
      hobbies: "Video Games, Toys",
      lookingFor: "Like to play video games",
    },
    {
      name: "AB",
      age: "9 Years",
      languages: "English",
      hobbies: "Drawing, Toys",
      lookingFor: "Creative play",
    },
    {
      name: "RS",
      age: "11 Years",
      languages: "Kannada, English",
      hobbies: "Football",
      lookingFor: "Outdoor games",
    },
    {
      name: "MK",
      age: "8 Years",
      languages: "English",
      hobbies: "Reading",
      lookingFor: "Study partner",
    },
  ];

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <Header title="Search" />

      {/* Map placeholder */}
      <div className="bg-gray-300 h-72 flex items-center justify-center">
        <div className="w-52 h-52 bg-gray-200 rounded-full relative">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-6 h-6 bg-white rounded-full absolute"
              style={{
                top: `${20 + i * 25}px`,
                left: `${40 + i * 15}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="px-4 py-4">
        <h3 className="text-lg font-medium mb-4">
          {results.length} Friends found
        </h3>

        <div className="grid grid-cols-2 gap-4">
          {results.map((r, i) => (
            <div
              key={i}
              className="border rounded-lg p-4 shadow-sm bg-white"
            >
              {/* Avatar + name */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full" />
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-xs text-gray-500">{r.age}</p>
                </div>
              </div>

              {/* Details */}
              <div className="text-sm space-y-2">
                <div>
                  <p className="font-medium">Languages</p>
                  <p>{r.languages}</p>
                </div>

                <div>
                  <p className="font-medium">Hobbies</p>
                  <p>{r.hobbies}</p>
                </div>

                <div>
                  <p className="font-medium">Looking for</p>
                  <p>{r.lookingFor}</p>
                </div>
              </div>

              {/* Connect */}
              <button className="mt-4 w-full bg-gray-200 py-2 rounded text-sm font-medium">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom navigation */}
      <BottomNav />
    </div>
  );
}
