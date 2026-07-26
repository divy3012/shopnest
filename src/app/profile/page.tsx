"use client";

import userImage from "@/assests/user.png";
import UseGetCurrentUser from "@/hooks/UseGetCurrentUser";
import { AppDispatch, RootState } from "@/redux/store";
import { setUserData } from "@/redux/userSlice";
import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";

function page() {
  UseGetCurrentUser();
  const user = useSelector((state: RootState) => state.user.userData);
  const router = useRouter();
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showEditShop, setShowEditShop] = useState(false);
  const [previewImage, setPreviewImage] = useState(user?.image || userImage);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [shopName, setShopName] = useState(user?.shopName || "");
  const [shopAddress, setShopAddress] = useState(user?.shopAddress || "");
  const [gstNumber, setGstNumber] = useState(user?.gstNumber || "");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const handlePreviewImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfileImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleUpdateShopDetails = async () => {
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

  const handleUpdateProfile = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("phone", phone);
    if (profileImage) {
      formData.append("image", profileImage);
    }
    setLoading(true);
    try {
      const result = await axios.post("/api/user/update-profile", formData);
      dispatch(setUserData(result.data));
      setLoading(false);
      setProfileImage(null);
      alert("Profile Update Succeddfully");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className=" min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 text-white px-4 pt-24 pb-10">
      <motion.div
        className="max-w-3xl bg-white/10 p-5 sm:p-10 rounded-2xl backdrop-blur-md border border-white/20 shadow-xg mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-col items-center text-center">
          <motion.div
            className="w-24 h-2/4 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white/30 hover:border-blue-400"
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src={previewImage}
              alt="profile"
              width={120}
              height={120}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <h2 className=" text-2xl sm:text-3xl font-bold mt-4">{user?.name}</h2>
          <p className=" text-gray-300 text-sm sm:text-base">{user?.email}</p>
          <p className=" text-gray-400 text-xs sm:text-sm mt-1">
            Role :{" "}
            <span className=" text-blue-400 uppercase">{user?.role}</span>
          </p>
        </div>
        <div className="mt-5 space-y-3 text-sm sm:text-base">
          <p>
            <b>Phone:</b> {user?.phone || "-"}
          </p>
          {user?.role === "vendor" && (
            <>
              {" "}
              <p>
                <b>Shop Name:</b> {user?.shopName || "-"}
              </p>
              <p>
                <b>Shop Address:</b> {user?.shopAddress || "-"}
              </p>
              <p>
                <b>GST Number:</b> {user?.gstNumber || "-"}
              </p>
            </>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 mt-8">
          {user?.role === "user" && (
            <motion.button
              className="bg-gray-600 hover:bg-gray-700 rounded-lg py-3 font-semibold"
              whileHover={{ scale: 1.02 }}
              onClick={() => router.push("/orders")}
            >
              My Orders
            </motion.button>
          )}
          <motion.button
            className="bg-blue-600 hover:bg-blue-700 rounded-lg py-3 font-semibold"
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              setShowEditProfile(!showEditProfile);
              setShowEditShop(false);
            }}
          >
            Edit Profile
          </motion.button>
          {user?.role === "vendor" && (
            <motion.button
              className="bg-gray-600 hover:bg-gray-700 rounded-lg py-3 font-semibold"
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                setShowEditShop(!showEditShop);
                setShowEditProfile(false);
              }}
            >
              Edit Shop Details
            </motion.button>
          )}
        </div>
        <AnimatePresence>
          {showEditProfile && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="mt-10 bg-white/5 p-5 sm:p-6 rounded-xl border border-white/20"
            >
              <h3 className="text-xl font-bold mb-5">Edit Profile</h3>
              <div className="flex flex-col items-center mb-6">
                <motion.div
                  className="w-24 h-24 rounded-full overflow-hidden mb-3 border-2 border-white/30 hover:border-blue-600"
                  whileHover={{ scale: 1.05 }}
                >
                  <Image
                    src={previewImage}
                    alt="select Image"
                    width={120}
                    height={120}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <label className="bg-blue-600 cursor-pointer px-4 py-2 rounded-lg text-sm">
                  Select Image{" "}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handlePreviewImage}
                  />
                </label>
              </div>
              <div className=" space-y-4">
                <input
                  type="text"
                  className="w-full p-3 bg-white/10 border border-white/20 rounded"
                  placeholder="Full Name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
                <input
                  type="text"
                  className="w-full p-3 bg-white/10 border border-white/20 rounded"
                  placeholder="Phone Number"
                  onChange={(e) => setPhone(e.target.value)}
                  value={phone}
                />
                <motion.button
                  className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg py-3 font-semibold"
                  whileHover={{ scale: 1.02 }}
                  onClick={handleUpdateProfile}
                  disabled={loading}
                >
                  {loading ? (
                    <ClipLoader size={20} color="white" />
                  ) : (
                    " Update Profile"
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showEditShop && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="mt-10 bg-white/5 p-5 sm:p-6 rounded-xl border border-white/20"
            >
              <h3 className="text-xl font-bold mb-5">Edit Shop Details</h3>
              <div className=" space-y-4">
                <input
                  type="text"
                  className="w-full p-3 bg-white/10 border border-white/20 rounded"
                  placeholder="Shop Name"
                  onChange={(e) => setShopName(e.target.value)}
                  value={shopName}
                />
                <input
                  type="text"
                  className="w-full p-3 bg-white/10 border border-white/20 rounded"
                  placeholder="Shop Adddress"
                  onChange={(e) => setShopAddress(e.target.value)}
                  value={shopAddress}
                />
                <input
                  type="text"
                  className="w-full p-3 bg-white/10 border border-white/20 rounded"
                  placeholder="GST Number"
                  onChange={(e) => setGstNumber(e.target.value)}
                  value={gstNumber}
                />
                <motion.button
                  className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg py-3 font-semibold"
                  whileHover={{ scale: 1.02 }}
                  onClick={handleUpdateShopDetails}
                  disabled={loading}
                >
                  {loading ? (
                    <ClipLoader size={20} color="white" />
                  ) : (
                    " Update Shop Details"
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default page;
