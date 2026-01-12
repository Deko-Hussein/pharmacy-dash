// import { useState } from "react";
// import {
//   FaHome,
//   FaChartLine,
//   FaShoppingCart,
//   FaUsers,
//   FaCog,
// } from "react-icons/fa";

// export default function Sidebar() {
//   const [active, setActive] = useState("Dashboard");

//   const menu = [
//     { name: "Dashboard", icon: <FaHome /> },
//     { name: "Sales", icon: <FaChartLine /> },
//     { name: "Orders", icon: <FaShoppingCart /> },
//     { name: "Customers", icon: <FaUsers /> },
//     { name: "Settings", icon: <FaCog /> },
//   ];

//   return (
//     <div className="fixed left-0 top-0 h-screen w-20 bg-slate-900 text-white flex flex-col items-center py-6 space-y-6">
//       {/* Logo */}
//       <div className="text-2xl font-bold text-blue-500">A</div>

//       {/* Icons */}
//       {menu.map((item) => (
//         <div
//           key={item.name}
//           onClick={() => setActive(item.name)}
//           className={`text-xl p-3 rounded-lg cursor-pointer transition
//           ${
//             active === item.name
//               ? "bg-blue-600 text-white"
//               : "text-slate-400 hover:bg-slate-800 hover:text-white"
//           }`}
//         >
//           {item.icon}
//         </div>
//       ))}
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaChartLine,
  FaShoppingCart,
  FaUsers,
  FaCog,
} from "react-icons/fa";

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();

  const menu = [
    { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
    { name: "Sales", icon: <FaChartLine />, path: "/sales" },
    { name: "Orders", icon: <FaShoppingCart />, path: "/orders" },
    { name: "Customers", icon: <FaUsers />, path: "/customers" },
    { name: "Settings", icon: <FaCog />, action: "logout" },
  ];

  function handleClick(item) {
    setActive(item.name);

    if (item.action === "logout") {
      setShowLogout(true); 
      return;
    }

    if (item.path) {
      navigate(item.path);
    }
  }

  function confirmLogout() {
    // Mustaqbalka: localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <>
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-20 bg-slate-900 text-white flex flex-col items-center py-6 space-y-6">
        <div className="text-2xl font-bold text-blue-500">A</div>

        {menu.map((item) => (
          <div
            key={item.name}
            onClick={() => handleClick(item)}
            className={`text-xl p-3 rounded-lg cursor-pointer transition
            ${
              active === item.name
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {item.icon}
          </div>
        ))}
      </div>

      {/* Logout Modal */}
      {showLogout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
            <h2 className="text-lg font-bold mb-3">Logout</h2>
            <p className="text-slate-600 mb-5">
              Are you sure you want to logout?{" "}
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={confirmLogout}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Yes
              </button>

              <button
                onClick={() => setShowLogout(false)}
                className="bg-slate-300 px-4 py-2 rounded"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
