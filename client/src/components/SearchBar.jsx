import React, { useState } from "react";

const SearchBar = ({ medicines = [] }) => {
  const [query, setQuery] = useState("");

  const filtered = medicines.filter((med) =>
    med.name.toLowerCase().includes(query.toLowerCase())
  );

  const getStatusColor = (status) => {
    if (status === "available") return "text-green-600";
    if (status === "not_available") return "text-red-600";
    return "text-gray-500";
  };

  return (
    <div className="w-full mb-3">

      {/* 🔹 Input */}
      <input
        type="text"
        placeholder="Search medicine..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* 🔹 Results */}
      {query && (
        <div className="bg-white border mt-2 rounded-xl shadow-sm max-h-60 overflow-y-auto">

          {filtered.length > 0 ? (
            filtered.map((med) => (
              <div
                key={med._id}
                className="flex justify-between items-center px-3 py-2 border-b last:border-none"
              >
                <span className="text-sm capitalize">{med.name}</span>

                <span
                  className={`text-xs font-medium ${getStatusColor(
                    med.status
                  )}`}
                >
                  {med.status}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center text-xs text-gray-400 py-3">
              No medicine found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;