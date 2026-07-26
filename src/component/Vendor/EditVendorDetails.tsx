"use client";

import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  AiOutlineFileText,
  AiOutlineHome,
  AiOutlineShop,
} from "react-icons/ai";
import { ClipLoader } from "react-spinners";

function EditVendorDetails() {
  const [shopName, setShopName] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopAddress || !shopName || !gstNumber) {
      alert("All fields are required");
    }
    setLoading(true);
    try {
      const result = await axios.post("/api/vendor/edit-details", {
        shopAddress,
        shopName,
        gstNumber,
      });
      setShopAddress("");
      setShopName("");
      setGstNumber("");
      setLoading(false);
      router.push("/");
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white/10 backdrop-blur-md shadow-xl rounded-3xl p-8 border border-white/10"
        >
          <h3 className=" text-3xl font-semibold text-center mb-5">
            Complete Your Shop Details
          </h3>
          <p className="text-sm text-center text-gray-300 mb-6">
            Enter your bussiness information to activate your vendor account
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className=" relative">
              <AiOutlineShop
                className=" absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={22}
              />
              <input
                type="text"
                className="w-full bg-white/10 border border-white/30 rounded-lg p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Shop Name"
                required
                onChange={(e) => setShopName(e.target.value)}
                value={shopName}
              />
            </div>
            <div className=" relative">
              <AiOutlineHome
                className=" absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={22}
              />
              <input
                type="text"
                className="w-full bg-white/10 border border-white/30 rounded-lg p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Shop Address"
                required
                onChange={(e) => setShopAddress(e.target.value)}
                value={shopAddress}
              />
            </div>
            <div className=" relative">
              <AiOutlineFileText
                className=" absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={22}
              />
              <input
                type="text"
                className="w-full bg-white/10 border border-white/30 rounded-lg p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="GST Number"
                required
                onChange={(e) => setGstNumber(e.target.value)}
                value={gstNumber}
              />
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

export default EditVendorDetails;
