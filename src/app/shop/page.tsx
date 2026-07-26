"use client";

import UseGetAllVendor from "@/hooks/UseGetAllVendor";
import { IUser } from "@/models/user.model";
import { RootState } from "@/redux/store";
import { motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

function ShopPage() {
  UseGetAllVendor();
  const { allVendorData } = useSelector((state: RootState) => state.vendor);
  const router = useRouter();

  const allVerifiedVendor = Array.isArray(allVendorData)
    ? allVendorData.filter((v: any) => v.verificationStatus === "approved")
    : [];

  if (!allVerifiedVendor || allVerifiedVendor.length === 0) {
    return (
      <div className="min-h-[30vh] flex items-center justify-center text-white bg-black">
        No Shop Found
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-black via-gray-900 to-black px-4 py-6">
      <div className="max-w-7xl mx-auto mb-13 text-center">
        <h1 className=" text-2xl sm:text-3xl font-bold text-white">
          Explore Trusted Shops & Verified Sellers
        </h1>
        <p className=" text-gray-300 text-sm">
          Discover verified vendors, authenticated stores & their exclusive
          products
        </p>
      </div>
      <div className=" max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {allVerifiedVendor.map((v: IUser, i: number) => (
            <motion.div
              onClick={() => router.push(`/shopDetails/${v._id}`)}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white text-black rounded-2xl p-4 cursor-pointer border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300"
              key={i}
            >
              <div className=" bg-gray-200 w-full relative aspect-4/3 rounded-xl overflow-hidden mb-3 flex justify-center items-center">
                {v.image ? (
                  <Image
                    src={v.image}
                    alt="img"
                    fill
                    className=" object-cover"
                  />
                ) : (
                  <div>No Image found</div>
                )}
              </div>
              <h2 className=" text-center text-lg font-semibold">
                {v.shopName}
              </h2>
              <p className="text-xs text-center text-gray-500 mt-1 line-clamp-2">
                {v.shopAddress}
              </p>
              <div className="flex justify-center  mt-2">
                <span className="px-3 py-1 rounded-full font-medium bg-green-100 text-green-700 text-[10px]">
                  {v.verificationStatus}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShopPage;
