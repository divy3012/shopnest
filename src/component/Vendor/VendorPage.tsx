"use client";

import { IUser } from "@/models/user.model";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ClipLoader } from "react-spinners";
import VendorDashboard from "./VendorDashboard";

function VendorPage({ user }: { user: IUser }) {
  const router = useRouter();
  const [openVerifyForm, setOpenVerifyForm] = useState(false);
  const [shopName, setShopName] = useState(user.shopName || "");
  const [shopAddress, setShopAddress] = useState(user.shopAddress || "");
  const [gstNumber, setGstNumber] = useState(user.gstNumber || "");
  const [loading, setLoading] = useState(false);
  const handleVerifyAgain = async () => {
    if (!shopAddress || !shopName || !gstNumber) {
      alert("All fields are required");
    }
    setLoading(true);
    try {
      const result = await axios.post("/api/vendor/verify-again", {
        shopAddress,
        shopName,
        gstNumber,
      });
      setLoading(false);
      router.push("/");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center text-white bg-linear-to-br from-gray-900 via-black to-gray-900">
        Loading...
      </div>
    );
  }
  if (user.verificationStatus === "approved") {
    return <VendorDashboard />;
  }
  if (user.verificationStatus === "pending") {
    return (
      <div className="w-full min-h-screen flex items-center justify-center text-white bg-linear-to-br from-gray-900 via-black to-gray-900 px-4">
        <div className="bg-white/10 border border-white/30 backdrop-blur-md p-12 rounded-2xl shadow-2xl max-w-2xl w-full text-center">
          <h2 className=" text-4xl font-bold mb-6 text-blue-400">
            Verification Pending
          </h2>
          <p className=" text-lg text-gray-200 leading-relaxed">
            You can access vendor dashboard only after{" "}
            <span className=" font-semibold">Admin Verification</span>{" "}
          </p>
          <div className=" text-base mt-6 text-gray-300">
            VerificationStatus :{" "}
            <span className=" text-blue-400 font-semibold uppercase">
              {user.verificationStatus}
            </span>
          </div>
          <div className="mt-10 text-sm text-gray-400">
            It usually takes 2-3 hours.
          </div>
        </div>
      </div>
    );
  }
  if (user.verificationStatus === "rejected") {
    return (
      <div className="w-full min-h-screen flex items-center justify-center text-white bg-linear-to-br from-gray-900 via-black to-gray-900 px-4">
        <div className="bg-white/10 border border-white/30 backdrop-blur-md p-12 rounded-2xl shadow-2xl max-w-2xl w-full text-center">
          <h2 className=" text-4xl font-bold mb-6 text-red-400">
            Verification Rejected
          </h2>
          <p className=" text-lg text-gray-200 leading-relaxed">
            Your bussiness verification rejected by{" "}
            <span className=" font-semibold">Admin </span>{" "}
          </p>
          <div className=" text-base mb-2 mt-6 text-gray-300">
            VerificationStatus :{" "}
            <span className=" text-blue-400 font-semibold uppercase">
              {user.verificationStatus}
            </span>
          </div>
          <div className="mb-6 text-sm text-red-300">
            Reason: {user.rejectedReason}
          </div>
          {!openVerifyForm ? (
            <button
              className="bg-blue-600 hover:bg-blue-700 rounded-lg px-8 py-3 font-semibold"
              onClick={() => setOpenVerifyForm(true)}
            >
              Verify Again
            </button>
          ) : (
            <div className="mt-6 text-left space-y-4">
              <input
                type="text"
                className="w-full p-3 rounded bg-white/10 border border-white/20"
                placeholder="Shop Name"
                onChange={(e) => setShopName(e.target.value)}
                value={shopName}
              />
              <input
                type="text"
                className="w-full p-3 rounded bg-white/10 border border-white/20"
                placeholder="Shop Address"
                onChange={(e) => setShopAddress(e.target.value)}
                value={shopAddress}
              />
              <input
                type="text"
                className="w-full p-3 rounded bg-white/10 border border-white/20"
                placeholder="GST Number"
                onChange={(e) => setGstNumber(e.target.value)}
                value={gstNumber}
              />
              <button
                className="w-full bg-green-600 hover:bg-green-700 rounded-lg py-3 font-semibold"
                disabled={loading}
                onClick={handleVerifyAgain}
              >
                {loading ? <ClipLoader size={20} color="white" /> : " Submit"}
              </button>
              <button
                className="w-full bg-gray-700 hover:bg-gray-800 rounded-lg py-3 font-semibold"
                onClick={() => setOpenVerifyForm(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default VendorPage;
