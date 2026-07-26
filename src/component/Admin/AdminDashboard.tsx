"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { FaBox, FaCheckCircle, FaShoppingBag, FaStore } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import Dashboard from "./Dashboard";
import ProductApproval from "./ProductApproval";
import UserOrders from "./UserOrders";
import VendorApproval from "./VendorApproval";
import VendorDetails from "./VendorDetails";

function AdminDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [openMenu, setOpenMenu] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;

      case "vendors":
        return <VendorDetails />;

      case "orders":
        return <UserOrders />;

      case "vendor-approval":
        return <VendorApproval />;

      case "product-approval":
        return <ProductApproval />;

      default:
        return <Dashboard />;
    }
  };

  const menu = [
    { id: "dashboard", label: "Dashboard", icon: <MdDashboard size={22} /> },
    { id: "vendors", label: "Vendor Details", icon: <FaStore size={22} /> },
    { id: "orders", label: "User Orders", icon: <FaShoppingBag size={22} /> },
    {
      id: "vendor-approval",
      label: "Vendor Approval",
      icon: <FaCheckCircle size={22} />,
    },
    {
      id: "product-approval",
      label: "Product Requests",
      icon: <FaBox size={22} />,
    },
  ];
  return (
    <div className="min-h-screen w-full flex  bg-linear-to-br from-gray-900 via-black to-gray-900 text-white">
      <div className="lg:hidden fixed top-15 left-0 px-6 py-3 border-b border-gray-700 z-50 flex items-center justify-between w-full">
        <h1 className=" text-xl font-bold">Admin Panel</h1>
        {!openMenu && (
          <button onClick={() => setOpenMenu(true)}>
            <AiOutlineMenu size={25} />
          </button>
        )}
      </div>
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="hidden lg:block w-72 bg-gray-800/40 border-r border-gray-700 backdrop-blur-xl p-6 mt-12"
      >
        <h1 className=" text-xl font-bold mb-6">Admin Panel</h1>
        <div className="flex flex-col gap-3">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm ${activePage === item.id ? "bg-blue-600 text-white" : "bg-gray-800 hover:bg-gray-700"}`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </motion.div>
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-0 left-0 w-72 h-full bg-gray-800/90 p-6 z-100 border-r border-gray-700 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h1 className=" text-xl font-bold">Admin Panel</h1>
              <button onClick={() => setOpenMenu(false)}>
                <AiOutlineClose size={25} />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {menu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setOpenMenu(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm ${activePage === item.id ? "bg-blue-600 text-white" : " bg-black/20 hover:bg-gray-700"}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 p-10 mt-16 lg:mt-0 "
      >
        {renderPage()}
      </motion.div>
    </div>
  );
}

export default AdminDashboard;
