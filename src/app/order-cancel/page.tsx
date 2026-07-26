"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { FaTimesCircle } from "react-icons/fa";

function page() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-linear-to-br from-red-900 via-black to-gray-900 flex items-center justify-center px-4">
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
          <FaTimesCircle className=" text-red-400" size={120} />
        </motion.div>
        <h1 className=" text-3xl font-bold text-white mt-6">Order Failed</h1>
        <p className=" text-gray-300 mt-3">Something went wrong</p>
        <p className=" text-sm text-gray-400 mt-1">
          Please try again and choose another payment method.
        </p>
        <motion.button
          className="mt-8 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-semibold w-full"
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
