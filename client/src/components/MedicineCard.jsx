import React from "react";

const MedicineCard = ({
  medicine,
  onAvailable,
  onNotAvailable,
  onDelete,
  showActions = true,
  showDelete = false,
}) => {
  const getStatusColor = () => {
    if (medicine.status === "available") return "bg-green-100 text-green-700";
    if (medicine.status === "not_available") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="bg-white shadow-sm border rounded-xl p-3 mb-3 flex flex-col gap-2">

      {/* 🔹 Top Section */}
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold capitalize">
          {medicine.name}
        </h2>

        <span
          className={`text-[10px] px-2 py-1 rounded-full ${getStatusColor()}`}
        >
          {medicine.status}
        </span>
      </div>

      {/* 🔹 Count Info */}
      <div className="text-xs text-gray-500">
        Ordered: {medicine.count || 1} times
      </div>

      {/* 🔹 Action Buttons */}
      {showActions && (
        <div className="flex gap-2 mt-1">

          {/* 🟢 Available */}
          <button
            onClick={() => onAvailable(medicine._id)}
            className="flex-1 bg-green-500 text-white text-xs py-1.5 rounded-lg active:scale-95"
          >
            Available
          </button>

          {/* 🔴 Not Available */}
          <button
            onClick={() => onNotAvailable(medicine._id)}
            className="flex-1 bg-red-500 text-white text-xs py-1.5 rounded-lg active:scale-95"
          >
            Not Found
          </button>
        </div>
      )}

      {/* 🔹 Delete Button (only for available page) */}
      {showDelete && (
        <button
          onClick={() => onDelete(medicine._id)}
          className="mt-1 bg-gray-800 text-white text-xs py-1.5 rounded-lg active:scale-95"
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default MedicineCard;