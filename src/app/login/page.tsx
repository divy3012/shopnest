"use client";

import { Eye, EyeOff } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { ClipLoader } from "react-spinners";

function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const session = useSession();

  const handleSignIn = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      setLoading(false);
      setEmail("");
      setPassword("");
      router.push("/");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md text-center bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20"
        >
          <h1 className=" text-2xl font-semibold mb-6 text-gray-100 text-center">
            Welcome back to <span className=" text-blue-400">ShopNest</span>
          </h1>
          <form onSubmit={handleSignIn} className="flex flex-col gap-4">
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
              {loading ? <ClipLoader size={20} color="white" /> : " Login"}
            </motion.button>
            <div className="flex items-center my-3">
              <div className="h-px flex-1 bg-gray-600" />
              <div className="text-sm px-3 text-gray-400">OR</div>
              <div className="h-px flex-1 bg-gray-600" />
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => signIn("google", { callbackUrl: "/" })}
              className="flex items-center justify-center gap-3 py-3  rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 transition"
            >
              <FcGoogle size={20} />
              <span className=" font-medium">Continue with Google</span>
            </motion.button>
            <p className=" text-center text-sm mt-4 text-gray-400">
              Don't have an Account ?{" "}
              <span
                className="text-blue-400 hover:underline hover:text-blue-300 transition cursor-pointer"
                onClick={() => router.push("/register")}
              >
                SignUp
              </span>
            </p>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default SignIn;
