import { NavLink } from "react-router-dom";
import {
  Home,
  PlusCircle,
  CheckCircle,
  XCircle,
  BarChart3,
} from "lucide-react";

const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-md z-50">
      <div className="flex justify-around items-center py-2">

        {/* Add Medicine */}
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${
              isActive ? "text-blue-600" : "text-gray-500"
            }`
          }
        >
          <PlusCircle size={22} />
          <span>Add</span>
        </NavLink>

        {/* All Medicines */}
        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${
              isActive ? "text-blue-600" : "text-gray-500"
            }`
          }
        >
          <Home size={22} />
          <span>Orders</span>
        </NavLink>

        {/* Available */}
        <NavLink
          to="/available"
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${
              isActive ? "text-green-600" : "text-gray-500"
            }`
          }
        >
          <CheckCircle size={22} />
          <span>Available</span>
        </NavLink>

        {/* Not Available */}
        <NavLink
          to="/not-available"
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${
              isActive ? "text-red-600" : "text-gray-500"
            }`
          }
        >
          <XCircle size={22} />
          <span>Not Found</span>
        </NavLink>

        {/* Analytics */}
        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${
              isActive ? "text-purple-600" : "text-gray-500"
            }`
          }
        >
          <BarChart3 size={22} />
          <span>Stats</span>
        </NavLink>

      </div>
    </div>
  );
};

export default BottomNav;