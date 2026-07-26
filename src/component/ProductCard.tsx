"use client";
import { IProduct } from "@/models/product.model";
import axios from "axios";
import { motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaRegStar,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

function ProductCard({ product }: { product: IProduct }) {
  const images = [
    product.image1,
    product.image2,
    product.image3,
    product.image4,
  ].filter(Boolean);
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };
  const router = useRouter();

  const totalReviews = product?.reviews?.length || 0;

  const avgReviews =
    product && totalReviews > 0
      ? (
          product.reviews.reduce(
            (sum: number, r: { rating: number }) => sum + r.rating,
            0,
          ) / totalReviews
        ).toFixed(1)
      : 0;

  const handleAddCart = async (e: React.MouseEvent) => {
    e.stopPropagation();

    try {
      const result = await axios.post("/api/user/cart/add", {
        productId: product?._id,
        quantity: 1,
      });
      router.push("/cart");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <motion.div
      onClick={() => router.push(`/viewProduct/${product._id}`)}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 18 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.03 }}
      className=" bg-white rounded-xl shadow-md overflow-hidden border hover:shadow-xl transition cursor-pointer"
    >
      <div className=" relative w-full h-55 bg-gray-100 overflow-hidden flex items-center justify-center">
        <div className=" relative w-[90%] h-[90%]">
          <Image
            src={images[current]}
            alt={product.title}
            fill
            className=" object-contain"
            sizes="(max-width:768px) 100vw, 300px"
          />
        </div>
        <button
          className=" absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white rounded-full p-2 z-10"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
        >
          <FaChevronLeft size={14} />
        </button>
        <button
          className=" absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white rounded-full p-2 z-10"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
        >
          <FaChevronRight size={14} />
        </button>
        <div className=" absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${current === i ? "bg-black" : "bg-black/40"}`}
            ></span>
          ))}
        </div>
      </div>
      <div className=" p-4 space-y-2">
        <h3 className=" font-semibold text-sm text-black line-clamp-1">
          {product.title}
        </h3>
        <p className=" text-xs text-gray-500">{product.category}</p>
        <p className=" font-bold text-gray-600 text-lg">₹ {product.price}</p>
        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          {[1, 2, 3, 4, 5].map((i) =>
            i <= Math.round(Number(avgReviews)) ? (
              <FaStar key={i} />
            ) : (
              <FaRegStar key={i} />
            ),
          )}
          <span className=" text-gray-500 text-xs ml-1">
            ({avgReviews} / {totalReviews})
          </span>
        </div>
        <p className=" text-gray-500 text-xs">
          Sold by : <span>{product.vendor.shopName}</span>
        </p>
        <motion.button
          className="w-full rounded-lg flex items-center justify-center bg-black text-white py-2 mt-3 gap-2 hover:bg-gray-900 transition"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleAddCart}
        >
          <FaShoppingCart size={14} /> Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}

export default ProductCard;
