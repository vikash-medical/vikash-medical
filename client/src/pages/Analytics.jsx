import React, { useEffect, useState } from "react";
import axios from "axios";

const Analytics = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortType, setSortType] = useState("high"); // high | low

  const API = import.meta.env.VITE_API_URL;

  // 🔹 Fetch all medicines
  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${API}/medicine/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMedicines(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // 🔹 Sorting logic
  const sortedMedicines = [...medicines].sort((a, b) => {
    if (sortType === "high") {
      return (b.count || 0) - (a.count || 0);
    } else {
      return (a.count || 0) - (b.count || 0);
    }
  });

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-4 pb-20">

      {/* 🔹 Title */}
      <h1 className="text-lg font-semibold mb-3">
        Medicine Analytics
      </h1>

      {/* 🔹 Filter */}
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setSortType("high")}
          className={`flex-1 py-2 rounded-lg text-sm ${
            sortType === "high"
              ? "bg-blue-600 text-white"
              : "bg-white border"
          }`}
        >
          High → Low
        </button>

        <button
          onClick={() => setSortType("low")}
          className={`flex-1 py-2 rounded-lg text-sm ${
            sortType === "low"
              ? "bg-blue-600 text-white"
              : "bg-white border"
          }`}
        >
          Low → High
        </button>
      </div>

      {/* 🔹 List */}
      {loading ? (
        <p className="text-center text-sm text-gray-500">
          Loading...
        </p>
      ) : medicines.length === 0 ? (
        <p className="text-center text-sm text-gray-400">
          No data available
        </p>
      ) : (
        sortedMedicines.map((med, index) => (
          <div
            key={med._id}
            className="bg-white p-3 rounded-xl shadow-sm mb-2 flex justify-between items-center"
          >
            <div>
              <p className="text-sm font-medium capitalize">
                {index + 1}. {med.name}
              </p>
              <p className="text-xs text-gray-500">
                Ordered: {med.count || 1} times
              </p>
            </div>

            {/* 🔥 Status indicator */}
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                med.status === "available"
                  ? "bg-green-100 text-green-600"
                  : med.status === "not_available"
                  ? "bg-red-100 text-red-600"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {med.status}
            </span>
          </div>
        ))
      )}
    </div>
  );
};

export default Analytics;