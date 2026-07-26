"use client";

import UseGetAllVendor from "@/hooks/UseGetAllVendor";
import { IProduct } from "@/models/product.model";
import { AppDispatch, RootState } from "@/redux/store";
import { setAllProductsData } from "@/redux/vendorSlice";
import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";

function ProductApproval() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  UseGetAllVendor();
  const [loading, setLoading] = useState(false);
  const [openRejectModel, setOpenRejectModel] = useState(false);
  const [rejectedReason, setRejectedReason] = useState("");

  const allProductsData: IProduct[] = useSelector(
    (state: RootState) => state.vendor.allProductsData,
  );
  const pendingProduct = Array.isArray(allProductsData)
    ? allProductsData.filter((v) => v.verificationStatus === "pending")
    : [];
  const [selectProduct, setSelectProduct] = useState<IProduct | null>(null);
  const openRejectArea = async () => {
    setOpenRejectModel(true);
    setRejectedReason("");
  };

  const handleApproved = async () => {
    if (!selectProduct) return;
    setLoading(true);
    try {
      const result = await axios.post("/api/admin/update-product-status", {
        productId: selectProduct._id,
        status: "approved",
      });
      const updated = allProductsData.filter(
        (p) => p._id !== selectProduct._id,
      );
      dispatch(setAllProductsData(updated));
      setSelectProduct(null);
      setLoading(false);
      router.push("/");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectProduct) return;
    setLoading(true);
    try {
      const result = await axios.post("/api/admin/update-product-status", {
        productId: selectProduct._id,
        status: "rejected",
        rejectedReason,
      });
      const updated = allProductsData.filter(
        (p) => p._id !== selectProduct._id,
      );
      dispatch(setAllProductsData(updated));
      setSelectProduct(null);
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
        Product Approval Request
      </h1>
      <div className="hidden md:block bg-white/5 rounded-xl border border-white/10 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Image</th>
              <th className=" p-4">Title</th>
              <th className=" p-4">Price</th>
              <th className=" p-4">Category</th>
              <th className=" p-4">Status</th>
              <th className=" p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingProduct.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-400">
                  No Product Approval Requests Found
                </td>
              </tr>
            ) : (
              pendingProduct.map((product, index) => (
                <tr
                  key={index}
                  className=" border-t border-white/10 hover:bg-white/5"
                >
                  <td className="p-4">
                    <Image
                      src={product.image1}
                      alt="img"
                      width={50}
                      height={50}
                      className="r rounded object-cover"
                    />
                  </td>
                  <td className="p-4">{product.title || "-"}</td>
                  <td className="p-4">{product.price || "-"}</td>
                  <td className="p-4">{product.category || "-"}</td>
                  <td className="p-4">
                    <span className="ps-3 py-1 rounded-full text-xs bg-yellow-500/30 text-yellow-300">
                      {product.verificationStatus}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectProduct(product)}
                      className="px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-sm text-nowrap"
                    >
                      Check Details
                    </motion.button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="md:hidden flex flex-col gap-4">
        {pendingProduct.length === 0 ? (
          <div className=" text-gray-400 mt-10 text-center">
            No Product Approval Requests Found
          </div>
        ) : (
          pendingProduct.map((product, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/20 rounded-xl p-4 space-y-2"
            >
              <div className="flex items-center">
                <Image
                  src={product.image1}
                  alt="img"
                  width={60}
                  height={60}
                  className=" rounded"
                />
              </div>
              <div>
                <h3 className=" font-semibold">{product.title}</h3>
                <p className=" text-sm text-gray-400">₹ {product.price}</p>
              </div>
              <div className=" space-y-2 flex justify-between items-center">
                <p className=" text-sm text-gray-400"> {product.category}</p>

                <span className="ps-3 py-1 rounded-full text-xs bg-yellow-500/30 text-yellow-300">
                  {product.verificationStatus}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectProduct(product)}
                className="px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-sm w-full"
              >
                Check Details
              </motion.button>
            </div>
          ))
        )}
      </div>
      <AnimatePresence>
        {selectProduct && (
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
                Product Details
              </h3>
              <Image
                src={selectProduct.image1}
                alt="img1"
                width={50}
                height={50}
                className=" rounded mb-4"
              />
              <div className=" space-y-2 text-sm">
                <p>
                  <b>Title:</b> {selectProduct.title}
                </p>
                <p>
                  <b>Price:</b> ₹ {selectProduct.price}
                </p>
                <p>
                  <b>Category:</b> {selectProduct.category}
                </p>
                <p>
                  <b>Description:</b> {selectProduct.description}
                </p>
                <p>
                  <b>Status:</b>{" "}
                  <span className=" text-yellow-400">Pending</span>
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
                  onClick={() => setSelectProduct(null)}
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

export default ProductApproval;
