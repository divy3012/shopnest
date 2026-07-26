"use client";

import UseGetAllVendor from "@/hooks/UseGetAllVendor";
import { IUser } from "@/models/user.model";
import { AppDispatch, RootState } from "@/redux/store";
import { setAllVendorData } from "@/redux/vendorSlice";
import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";

function VendorApproval() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  UseGetAllVendor();
  const [loading, setLoading] = useState(false);
  const [openRejectModel, setOpenRejectModel] = useState(false);
  const [rejectedReason, setRejectedReason] = useState("");

  const allVendorData: IUser[] = useSelector(
    (state: RootState) => state.vendor.allVendorData,
  );
  const pendingVendor = Array.isArray(allVendorData)
    ? allVendorData.filter((v) => v.verificationStatus === "pending")
    : [];
  const [selectVendor, setSelectVendor] = useState<IUser | null>(null);
  const openRejectArea = async () => {
    setOpenRejectModel(true);
    setRejectedReason("");
  };

  const handleApproved = async () => {
    if (!selectVendor) return;
    setLoading(true);
    try {
      const result = await axios.post("/api/admin/update-vendor-status", {
        vendorId: selectVendor._id,
        status: "approved",
      });
      const updated = allVendorData.filter((v) => v._id !== selectVendor._id);
      dispatch(setAllVendorData(updated));
      setSelectVendor(null);
      setLoading(false);
      router.push("/");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectVendor) return;
    setLoading(true);
    try {
      const result = await axios.post("/api/admin/update-vendor-status", {
        vendorId: selectVendor._id,
        status: "rejected",
        rejectedReason,
      });
      const updated = allVendorData.filter((v) => v._id !== selectVendor._id);
      dispatch(setAllVendorData(updated));
      setSelectVendor(null);
      setLoading(false);
      setOpenRejectModel(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="w-full sm:px-6 lg:px-10 text-white px-3 py-6">
      <h1 className=" text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-center sm:text-left">
        Vendor Approval Request
      </h1>
      <div className="hidden md:block bg-white/5 rounded-xl border border-white/10 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Vendor Name</th>
              <th className=" p-4">Shop Name</th>
              <th className=" p-4">Phone</th>
              <th className=" p-4">Status</th>
              <th className=" p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingVendor.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-400">
                  No Vendor Approval Requests
                </td>
              </tr>
            ) : (
              pendingVendor.map((vendor, index) => (
                <tr
                  key={index}
                  className=" border-t border-white/10 hover:bg-white/5"
                >
                  <td className="p-4">{vendor.name || "-"}</td>
                  <td className="p-4">{vendor.shopName || "-"}</td>
                  <td className="p-4">{vendor.phone || "-"}</td>
                  <td className="p-4">
                    <span className="ps-3 py-1 rounded-full text-xs bg-yellow-500/30 text-yellow-300">
                      {vendor.verificationStatus}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => setSelectVendor(vendor)}
                      className="px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-sm"
                    >
                      Check Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="md:hidden flex flex-col gap-4">
        {pendingVendor.length === 0 ? (
          <div className=" text-gray-400 mt-10 text-center">
            No Vendor Approval Requests
          </div>
        ) : (
          pendingVendor.map((vendor, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/20 rounded-xl p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className=" font-semibold text-lg">{vendor.name}</h3>
                <span className="px-3 py-1 rounded-full text-xs bg-yellow-500/30 text-yellow-300">
                  {vendor.verificationStatus}
                </span>
              </div>
              <p className=" text-sm text-gray-300">
                <b>Shop:</b> {vendor.shopName}
              </p>
              <p className=" text-sm text-gray-300">
                <b>Phone:</b> {vendor.phone}
              </p>
              <button
                className="w-full mt-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-sm py-2"
                onClick={() => setSelectVendor(vendor)}
              >
                Check Details
              </button>
            </div>
          ))
        )}
      </div>
      <AnimatePresence>
        {selectVendor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className=" fixed inset-0 bg-black/70 z-50 px-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className=" bg-gray-900 rounded-2xl border border-white/10 p-6 w-full max-w-lg"
            >
              <h3 className=" text-xl sm:text-2xl mb-4 font-bold">
                Vendor Details
              </h3>
              <div className=" space-y-2 text-sm ">
                <p>
                  <b>Name :</b> {selectVendor.name}
                </p>
                <p>
                  <b>Email :</b> {selectVendor.email}
                </p>
                <p>
                  <b>Phone :</b> {selectVendor.phone}
                </p>
                <p>
                  <b>Shop Name :</b> {selectVendor.shopName}
                </p>
                <p>
                  <b>Shop Address :</b> {selectVendor.shopAddress}
                </p>
                <p>
                  <b>GST Number :</b> {selectVendor.gstNumber}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button
                  onClick={handleApproved}
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700 rounded-lg text-sm py-2"
                >
                  {loading ? <ClipLoader size={20} color="white" /> : "Approve"}
                </button>
                <button
                  className="flex-1 bg-red-600 hover:bg-red-700 rounded-lg text-sm py-2"
                  onClick={openRejectArea}
                >
                  Reject
                </button>
                <button
                  onClick={() => setSelectVendor(null)}
                  className="flex-1 bg-gray-700 hover:bg-gray-800 rounded-lg text-sm py-2"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {openRejectModel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className=" fixed inset-0 bg-black/70 z-50 px-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className=" bg-gray-900 rounded-2xl border border-white/10 p-6 w-full max-w-lg"
            >
              <h3 className=" text-xl sm:text-2xl mb-4 font-bold">
                Enter Rejection Reason
              </h3>

              <textarea
                className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-sm"
                rows={3}
                placeholder="Enter Rejection Reason"
                onChange={(e) => setRejectedReason(e.target.value)}
                value={rejectedReason}
              />

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button
                  className="flex-1 bg-red-600 hover:bg-red-700 rounded-lg text-sm py-2"
                  onClick={handleReject}
                  disabled={loading}
                >
                  {loading ? (
                    <ClipLoader size={20} color="white" />
                  ) : (
                    " Confirm Reject"
                  )}
                </button>
                <button
                  onClick={() => setOpenRejectModel(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-800 rounded-lg text-sm py-2"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default VendorApproval;
