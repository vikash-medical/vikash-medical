import React, { useState } from "react";
import axios from "axios";

const AddMedicine = () => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${import.meta.env.VITE_API_URL}/medicine/add`,
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Medicine added successfully ✅");
      setName("");
    } catch (err) {
      setMessage("Error adding medicine ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-4 pb-20">

      {/* 🔹 Title */}
      <h1 className="text-lg font-semibold mb-3">
        Add Medicine
      </h1>

      {/* 🔹 Form */}
      <form
        onSubmit={handleAdd}
        className="bg-white p-4 rounded-xl shadow-sm"
      >
        <input
          type="text"
          placeholder="Enter medicine name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400 mb-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium active:scale-95"
        >
          {loading ? "Adding..." : "Add Medicine"}
        </button>

        {/* 🔹 Message */}
        {message && (
          <p className="text-center text-xs mt-2 text-gray-600">
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default AddMedicine;