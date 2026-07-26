"use client";

import axios from "axios";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { ClipLoader } from "react-spinners";

function Register() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await axios.post("/api/auth/register", {
        name,
        email,
        password,
      });
      console.log(result.data);
      setName("");
      setEmail("");
      setPassword("");
      router.push("/");
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-lg text-center bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-10 border border-white/20"
          >
            <h1 className=" text-4xl font-bold mb-4 text-blue-400">
              Welcome to ShopNest
            </h1>
            <p className=" text-gray-300 mb-6">
              Register with one of the following account types
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "User", icon: "👤", value: "user" },
                { label: "Vendor", icon: "🏪", value: "vendor" },
                { label: "Admin", icon: "🧑‍💼", value: "admin" },
              ].map((item) => (
                <motion.div
                  key={item.value}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-white/5 hover:bg-white/20 rounded-xl cursor-pointer border border-white/30 shadow-lg flex flex-col items-center transition"
                >
                  <span className=" text-4xl mb-2">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium flex items-center justify-center w-full gap-2"
              onClick={() => setStep(2)}
            >
              Next <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        )}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md text-center bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20"
          >
            <h1 className=" text-2xl font-semibold mb-6 text-blue-300 text-center">
              Create Your Account
            </h1>
            <form onSubmit={handleSignUp} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="bg-white/10 border border-white/30 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email"
                required
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="bg-white/10 border border-white/30 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/10 border border-white/30 p-3 pr-12 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium flex items-center justify-center w-full"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <ClipLoader size={20} color="white" />
                ) : (
                  " Register Now"
                )}
              </motion.button>
              <div className="flex items-center my-3">
                <div className="h-px flex-1 bg-gray-600" />
                <div className="text-sm px-3 text-gray-400">OR</div>
                <div className="h-px flex-1 bg-gray-600" />
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-3 py-3  rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 transition"
                onClick={() => signIn("google", { callbackUrl: "/" })}
              >
                <FcGoogle size={20} />
                <span className=" font-medium">Continue with Google</span>
              </motion.button>
              <p className=" text-center text-sm mt-4 text-gray-400">
                Already have an Account ?{" "}
                <span
                  className="text-blue-400 hover:underline hover:text-blue-300 transition cursor-pointer"
                  onClick={() => router.push("/login")}
                >
                  SignIn
                </span>
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Register;
