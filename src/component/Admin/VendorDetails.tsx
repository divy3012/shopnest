"use client";

import UseGetAllVendor from "@/hooks/UseGetAllVendor";
import { IUser } from "@/models/user.model";
import { AppDispatch, RootState } from "@/redux/store";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function VendorDetails() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  UseGetAllVendor();

  const allVendorData: IUser[] = useSelector(
    (state: RootState) => state.vendor.allVendorData,
  );
  const approvedVendor = Array.isArray(allVendorData)
    ? allVendorData.filter((v) => v.verificationStatus === "approved")
    : [];
  const [selectVendor, setSelectVendor] = useState<IUser | null>(null);

  return (
    <div className="w-full sm:px-6 lg:px-10 text-white px-3 py-6">
      <h1 className=" text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-center sm:text-left">
        Vendor Approvaed Details
      </h1>
      <div className="hidden md:block bg-white/5 rounded-xl border border-white/10 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Vendor Name</th>
              <th className=" p-4">Shop Name</th>
              <th className=" p-4">Phone</th>
              <th className=" p-4">GSTIN</th>
              <th className=" p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {approvedVendor.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-400">
                  No Vendor Found
                </td>
              </tr>
            ) : (
              approvedVendor.map((vendor, index) => (
                <tr
                  key={index}
                  className=" border-t border-white/10 hover:bg-white/5"
                >
                  <td className="p-4 text-sm">{vendor.name || "-"}</td>
                  <td className="p-4 text-sm">{vendor.shopName || "-"}</td>
                  <td className="p-4 text-sm">{vendor.phone || "-"}</td>
                  <td className="p-4 text-sm">{vendor.gstNumber}</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => setSelectVendor(vendor)}
                      className="px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-sm"
                    >
                      Product Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="md:hidden flex flex-col gap-4">
        {approvedVendor.length === 0 ? (
          <div className=" text-gray-400 mt-10 text-center">
            No Vendor Found
          </div>
        ) : (
          approvedVendor.map((vendor, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/20 rounded-xl p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className=" font-semibold text-lg">{vendor.name}</h3>
                <span className="px-3 py-1 rounded-full text-xs bg-yellow-500/30 text-yellow-300">
                  {vendor.gstNumber}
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
                Product Details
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
              <h3 className=" text-xl sm:text-2xl mt-4 mb-4 font-bold">
                Products of {selectVendor.shopName}
              </h3>
              {selectVendor.vendorProducts?.length ? (
                <div className="max-h-100 overflow-y-auto pr-2 space-y-4">
                  {selectVendor.vendorProducts.map((p: any, i: number) => (
                    <div className=" bg-white/10 p-4 rounded-lg border border-white/20">
                      <div className="flex gap-3 items-center">
                        <Image
                          src={p.image1}
                          alt="img"
                          width={70}
                          height={70}
                          className=" rounded object-cover"
                        />
                        <div>
                          <p className=" font-semibold">{p.title}</p>
                          <p className=" text-sm text-gray-300">{p.price}</p>
                        </div>
                      </div>
                      <div className="mt-3 text-sm space-y-1">
                        <p>
                          <b>Category :</b> {p.category}
                        </p>
                        <p>
                          <b>Description :</b> {p.description}
                        </p>
                        <p>
                          <b>Verification :</b>{" "}
                          <span
                            className={`px-3 py-1 rounded text-xs ${p.verificationStatus === "approved" ? "bg-green-600/30 text-green-400" : p.verificationStatus === "pending" ? "bg-yellow-600/30 text-yellow-400" : "bg-red-600/30 text-red-400"}`}
                          >
                            {p.verificationStatus}
                          </span>{" "}
                        </p>
                        <p>
                          <b>Active :</b>{" "}
                          <span
                            className={`${p.isActive ? "text-green-400" : "text-red-400"}`}
                          >
                            {p.isActive ? "Yes" : "No"}
                          </span>{" "}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className=" text-center text-gray-400 mt-6">
                  No Products Found
                </p>
              )}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectVendor(null)}
                className="flex-1 bg-gray-700 hover:bg-gray-800 rounded-lg text-sm mt-3 py-2 w-full"
              >
                Cancel
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default VendorDetails;
