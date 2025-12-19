import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Search() {
  const navigate = useNavigate();

  const [age, setAge] = useState("4");
  const [gender, setGender] = useState("Girl");
  const [hobbies, setHobbies] = useState(["Video Games", "Dancing"]);
  const [sports, setSports] = useState(["Football", "Slides"]);
  const [otherInterest, setOtherInterest] = useState("");
  const [distance, setDistance] = useState(2); // km

  const toggleItem = (item, list, setList) => {
    setList(
      list.includes(item)
        ? list.filter(i => i !== item)
        : [...list, item]
    );
  };

  const handleSearch = () => {
    navigate("/search-results", {
      state: {
        age,
        gender,
        hobbies,
        sports,
        otherInterest,
        distance,
      },
    });
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <Header title="Search" />

      <div className="px-4 py-6 space-y-6">
        {/* Age */}
        <div>
          <p className="mb-2 font-medium">Age</p>
          <div className="flex gap-2 flex-wrap">
            {[
              ">3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "10",
              "11",
              "12",
            ].map((a) => (
              <button
                key={a}
                onClick={() => setAge(a)}
                className={`px-3 py-1 rounded border text-sm ${
                  age === a
                    ? "border-yellow-400 text-yellow-400"
                    : "text-gray-500"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Gender */}
        <div>
          <p className="mb-2 font-medium">Gender</p>
          <div className="flex gap-3">
            {["Girl", "Boy"].map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`px-6 py-2 rounded border ${
                  gender === g
                    ? "border-yellow-400 text-yellow-400"
                    : "text-gray-500"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Hobbies */}
        <div>
          <p className="mb-2 font-medium">Hobbies</p>
          <div className="flex gap-3 flex-wrap">
            {[
              "Video Games",
              "Reading",
              "Singing",
              "Dancing",
              "Running",
              "Toys",
            ].map((hobby) => (
              <button
                key={hobby}
                onClick={() =>
                  toggleItem(hobby, hobbies, setHobbies)
                }
                className={`px-4 py-2 rounded border text-sm ${
                  hobbies.includes(hobby)
                    ? "border-yellow-400 text-yellow-400"
                    : "text-gray-500"
                }`}
              >
                {hobby}
              </button>
            ))}
          </div>
        </div>

        {/* Sports */}
        <div>
          <p className="mb-2 font-medium">Sports</p>
          <div className="flex gap-3 flex-wrap">
            {["Football", "Cricket", "Slides", "Swimming", "Tennis"].map(
              (sport) => (
                <button
                  key={sport}
                  onClick={() =>
                    toggleItem(sport, sports, setSports)
                  }
                  className={`px-4 py-2 rounded border text-sm ${
                    sports.includes(sport)
                      ? "border-yellow-400 text-yellow-400"
                      : "text-gray-500"
                  }`}
                >
                  {sport}
                </button>
              )
            )}
          </div>
        </div>

        {/* Other Interest */}
        <div>
          <p className="mb-2 font-medium">Other Interest</p>
          <input
            value={otherInterest}
            onChange={(e) => setOtherInterest(e.target.value)}
            placeholder="Other interest"
            className="w-full border rounded px-4 py-3 text-sm"
          />
        </div>

        {/* Distance */}
        <div>
          <p className="mb-4 font-medium">Distance</p>

          <input
            type="range"
            min="0.5"
            max="10"
            step="0.5"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            className="w-full accent-yellow-400"
          />

          <div className="flex justify-between text-xs text-gray-600 mt-2">
            <span>&gt;500m</span>
            <span>&lt;2km</span>
            <span>Any Distance</span>
          </div>
        </div>

        {/* Search button */}
        <button
          onClick={handleSearch}
          className="w-full bg-yellow-400 py-4 rounded-full text-lg font-medium mt-6"
        >
          Search for Friends
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
