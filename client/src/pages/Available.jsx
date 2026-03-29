import React, { useEffect, useState } from "react";
import axios from "axios";
import MedicineCard from "../components/MedicineCard";
import SearchBar from "../components/SearchBar";

const Available = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);

  const API = import.meta.env.VITE_API_URL;

  // 🔹 Fetch available medicines
  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${API}/medicine/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const available = res.data.filter(
        (m) => m.status === "available"
      );

      setMedicines(available);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // 🗑️ Delete (stock aa gaya)
  const deleteMedicine = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`${API}/medicine/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMedicines((prev) =>
        prev.filter((m) => m._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  // 🔴 Move to Not Available
  const moveToNotAvailable = async (id) => {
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
        Available Medicines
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
          No available medicines
        </p>
      ) : (
        medicines.map((item) => (
          <MedicineCard
            key={item._id}
            medicine={item}
            showActions={false}
            showDelete={true}
            onDelete={deleteMedicine}
            onNotAvailable={moveToNotAvailable}
          />
        ))
      )}
    </div>
  );
};

export default Available;