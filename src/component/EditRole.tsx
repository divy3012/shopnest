"use client";

import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { AiOutlineShop, AiOutlineTool, AiOutlineUser } from "react-icons/ai";
import { ClipLoader } from "react-spinners";

function EditRole() {
  const router = useRouter();
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");
  const [adminExists, setAdminExists] = useState(false);
  const [loading, setLoading] = useState(false);

  const roles = [
    {
      label: "Admin",
      value: "admin",
      icon: <AiOutlineTool size={40} />,
    },
    {
      label: "Vendor",
      value: "vendor",
      icon: <AiOutlineShop size={40} />,
    },
    {
      label: "User",
      value: "user",
      icon: <AiOutlineUser size={40} />,
    },
  ];

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await axios.get("/api/admin/check-admin");
        setAdminExists(res.data.exists);
      } catch (error) {
        console.log(error);
        setAdminExists(false);
      }
    };
    checkAdmin();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role || !phone) {
      alert("Please select role and phone number");
      return;
    }
    setLoading(true);
    try {
      const result = await axios.post("/api/user/edit-role-phone", {
        phone,
        role,
      });
      console.log(result.data);
      setLoading(false);
      router.push("/");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg  bg-white/10 backdrop-blur-md rounded-3xl shadow-xl p-10 border border-white/10"
        >
          <h1 className=" text-4xl font-semibold text-center mb-4">
            Choose Your Role
          </h1>
          <p className=" text-center text-base text-gray-300 mb-8">
            Select your role and enter your mobile number to continue.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <input
              type="tel"
              placeholder="Enter Your Mobile Number"
              maxLength={10}
              required
              onChange={(e) => setPhone(e.target.value)}
              value={phone}
              className="bg-white/10 border border-white/30 rounded-lg p-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {roles.map((rol) => {
                const isAdminBlocked = rol.value === "admin" && adminExists;
                return (
                  <motion.div
                    key={rol.value}
                    whileHover={!isAdminBlocked ? { scale: 1.07 } : {}}
                    className={`cursor-pointer p-6 text-center border rounded-2xl font-medium transition ${role === rol.value ? "bg-blue-500/40 border-blue-500" : "border-white/20 bg-white/10 hover:bg-white/20"} ${isAdminBlocked && "opacity-40 cursor-not-allowed"}`}
                    onClick={() => {
                      if (isAdminBlocked) {
                        alert("⚠️ Admin already exists.You can't select admin");
                        return;
                      }
                      setRole(rol.value);
                    }}
                  >
                    <div className="flex justify-center mb-3">{rol.icon}</div>
                    <p>{rol.label}</p>
                    {isAdminBlocked && (
                      <p className="text-xs text-red-400 mt-2">
                        Admin Already Exists
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium flex items-center justify-center w-full gap-2"
              disabled={loading}
              type="submit"
            >
              {loading ? <ClipLoader size={20} color="white" /> : " Submit"}
            </motion.button>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default EditRole;
