import React, { useEffect, useState } from "react";
import axios from "axios";
import MedicineCard from "../components/MedicineCard";
import SearchBar from "../components/SearchBar";

const NotAvailable = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);

  const API = import.meta.env.VITE_API_URL;

  // 🔹 Fetch not available medicines
  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${API}/medicine/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const notAvailable = res.data.filter(
        (m) => m.status === "not_available"
      );

      setMedicines(notAvailable);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // 🟢 Move to Available
  const moveToAvailable = async (id) => {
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

      setMedicines((prev) =>
        prev.filter((m) => m._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  // 🗑️ Optional Delete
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

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-4 pb-20">

      {/* 🔹 Title */}
      <h1 className="text-lg font-semibold mb-3">
        Not Available Medicines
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
          No medicines here 🎉
        </p>
      ) : (
        medicines.map((item) => (
          <MedicineCard
            key={item._id}
            medicine={item}
            showActions={false}
            showDelete={true}
            onDelete={deleteMedicine}
            onAvailable={moveToAvailable}
          />
        ))
      )}
    </div>
  );
};

export default NotAvailable;