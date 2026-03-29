import React, { useEffect, useState } from "react";
import axios from "axios";
import MedicineCard from "../components/MedicineCard";
import SearchBar from "../components/SearchBar";

const AllMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);

  const API = import.meta.env.VITE_API_URL;

  // 🔹 Fetch all pending medicines
  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${API}/medicine/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // only pending
      const pending = res.data.filter(
        (m) => m.status === "pending"
      );

      setMedicines(pending);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // 🟢 Mark Available
  const markAvailable = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${API}/medicine/available/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // UI update
      setMedicines((prev) =>
        prev.filter((m) => m._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  // 🔴 Mark Not Available
  const markNotAvailable = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${API}/medicine/not-available/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMedicines((prev) =>
        prev.filter((m) => m._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-4 pb-20">

      {/* 🔹 Title */}
      <h1 className="text-lg font-semibold mb-3">
        Order Medicines
      </h1>

      {/* 🔍 Search */}
      <SearchBar medicines={medicines} />

      {/* 🔹 List */}
      {loading ? (
        <p className="text-center text-sm text-gray-500">
          Loading...
        </p>
      ) : medicines.length === 0 ? (
        <p className="text-center text-sm text-gray-400">
          No pending medicines
        </p>
      ) : (
        medicines.map((item) => (
          <MedicineCard
            key={item._id}
            medicine={item}
            onAvailable={markAvailable}
            onNotAvailable={markNotAvailable}
          />
        ))
      )}
    </div>
  );
};

export default AllMedicines;