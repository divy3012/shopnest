"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { FaBox, FaCheckCircle } from "react-icons/fa";

function page() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-linear-to-br from-green-900 via-black to-gray-900 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white/10 border border-white/20 shadow-2xl rounded-2xl backdrop-blur-xl p-10 max-w-md w-full text-center"
      >
        <motion.div
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <FaCheckCircle className=" text-green-400" size={120} />
        </motion.div>
        <h1 className=" text-3xl font-bold text-white mt-6">
          Order Placed Successfully
        </h1>
        <div className="flex flex-col items-center gap-2 mt-4 text-gray-300">
          <FaBox size={32} className=" text-blue-400" />
          <p>Your order has been recieved and is now being proceed.</p>
        </div>
        <motion.button
          className="mt-8 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold w-full"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push("/orders")}
        >
          Go to Orders
        </motion.button>
      </motion.div>
    </div>
  );
}

export default page;
