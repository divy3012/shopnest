"use client";

import ProductCard from "@/component/ProductCard";
import UseGetAllProducts from "@/hooks/UseGetAllProducts";
import { IProduct } from "@/models/product.model";
import { RootState } from "@/redux/store";
import axios from "axios";
import { motion } from "motion/react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { FaRegStar, FaStar, FaUserCircle } from "react-icons/fa";
import { useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";

function page() {
  UseGetAllProducts();
  const params = useParams();
  const productId = params.id as string;
  const { allProductsData } = useSelector((state: RootState) => state.vendor);
  const product: IProduct | undefined = allProductsData.find(
    (p: IProduct) => String(p._id) === String(productId),
  );

  const images: string[] = [
    product?.image1,
    product?.image2,
    product?.image3,
    product?.image4,
  ].filter((img): img is string => Boolean(img));

  const [activeImage, setActiveImage] = useState(0);

  const relatedProduct = allProductsData.filter(
    (p) => p.category === product?.category && p._id !== product._id,
  );

  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewImage, setReviewImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmitReview = async () => {
    const formData = new FormData();
    formData.append("productId", String(productId));
    formData.append("rating", String(reviewRating));
    formData.append("comment", reviewComment);
    if (reviewImage) {
      formData.append("image", reviewImage);
    }
    setLoading(true);
    try {
      const result = await axios.post("/api/vendor/add-review", formData);
      setLoading(false);
      setReviewComment("");
      setReviewImage(null);
      setPreview(null);
      setReviewRating(0);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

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
  const router = useRouter();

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
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col  lg:flex-row gap-4">
            <div className=" relative w-full lg:w-112.5 h-105 bg-white rounded-lg overflow-hidden flex items-center justify-center border border-white/10">
              {images.length > 0 && images[activeImage] && (
                <Image
                  src={images[activeImage]}
                  alt={product?.title || "image"}
                  fill
                  priority
                  className=" object-contain"
                />
              )}
            </div>
            <div className="flex flex-row lg:flex-col justify-center gap-3">
              {images.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={` relative w-20 h-20 rounded cursor-pointer flex items-center justify-center border transition-all ${activeImage === i ? "border-blue-600" : "border-white/20"} overflow-hidden hover:scale-[110%]`}
                >
                  <Image src={img} alt="img" fill className=" object-contain" />
                </div>
              ))}
            </div>
          </div>
          {product && (
            <div>
              <h3 className=" text-3xl text-white font-bold mb-3">
                {product?.title}
              </h3>
              <p className=" text-gray-400 mb-2">{product?.category}</p>
              <p className=" text-2xl text-green-500 font-bold">
                ₹ {product?.price}
              </p>
              <div className="flex items-center gap-2 mt-1 mb-4">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((i) =>
                    i <= Math.round(Number(avgReviews)) ? (
                      <FaStar key={i} />
                    ) : (
                      <FaRegStar key={i} />
                    ),
                  )}
                </div>
                <span className=" text-sm text-gray-400">
                  {avgReviews} / {totalReviews} Reviews
                </span>
              </div>
              <p className=" mb-4 text-gray-300">{product.description}</p>
              <p className=" mb-3 text-gray-50">
                Stock :{" "}
                <span
                  className={
                    product.stock > 0 ? "text-green-400" : "text-red-400"
                  }
                >
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </p>
              <motion.button
                className="w-full bg-blue-600 hover:bg-blue-700 rounded py-3 font-semibold transition text-white"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleAddCart}
              >
                Add to Cart
              </motion.button>
            </div>
          )}
        </div>
        {product && (
          <div className="mt-10 bg-white/5 border border-white/10 rounded-lg p-6">
            {product.isWearable && (
              <div className=" mb-5">
                <p className=" font-semibold mb-2 text-white">
                  Available Sizes
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes?.map((s) => (
                    <span className=" px-3 py-1 bg-white border border-white/20 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className=" space-y-2 text-gray-300 mb-6">
              {typeof product.replacementDays === "number" &&
                product.replacementDays > 0 && (
                  <p>✅ {product.replacementDays} Days Replacement</p>
                )}
              {product.freeDelivery === true && <p>✅ Free Delivery </p>}
              {product.payOnDelivery === true && <p>✅ Cash On Delivery </p>}
              {product.warranty && product.warranty !== "No Warranty" && (
                <p>✅ Warranty : {product.warranty}</p>
              )}
            </div>
            {Array.isArray(product.detailsPoints) &&
              product.detailsPoints.length > 0 && (
                <div className="mb-6">
                  <h3 className=" font-semibold mb-2 text-white">Highlights</h3>
                  <ul className=" text-gray-300 list-disc pl-5 space-y-1">
                    {product.detailsPoints.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        )}
        {Array.isArray(relatedProduct) && relatedProduct.length > 0 && (
          <div className=" mb-12">
            <h3 className=" text-2xl font-bold text-white mb-2">
              Related Product
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
              {relatedProduct.slice(0, 8).map((rp) => (
                <ProductCard key={rp._id?.toString()} product={rp} />
              ))}
            </div>
          </div>
        )}
        <div className="mb-16 bg-white/5 border border-white/10 rounded-lg p-6">
          <h3 className=" text-2xl font-bold mb-6 text-white">Reviews</h3>
          <div className=" mb-8">
            <p className=" text-white font-semibold mb-2">Add your Reviews</p>

            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setReviewRating(i)}
                  className="text-2xl transition-transform hover:scale-110"
                >
                  {i <= reviewRating ? (
                    <FaStar className="text-yellow-400" />
                  ) : (
                    <FaRegStar className="text-gray-400 hover:text-yellow-400" />
                  )}
                </button>
              ))}
            </div>
            <textarea
              className="w-full p-3 rounded bg-black text-white border border-white/20 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write a reviews..."
              rows={3}
              onChange={(e) => setReviewComment(e.target.value)}
              value={reviewComment}
            />

            <label className="block text-white font-semibold mb-2">
              Select Image
            </label>

            <div className="flex flex-col gap-3">
              <input
                type="file"
                id="img"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setReviewImage(file);
                    setPreview(URL.createObjectURL(file));
                  }
                }}
              />

              <label
                htmlFor="img"
                className="w-fit cursor-pointer rounded-lg bg-gray-600 px-4 py-2 text-white transition hover:bg-gray-700 text-sm "
              >
                Choose Image
              </label>

              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-32 w-32 rounded-lg border border-gray-600 object-cover"
                />
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className=" bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded mt-4"
              onClick={handleSubmitReview}
              disabled={loading}
            >
              {loading ? (
                <ClipLoader size={20} color="white" />
              ) : (
                " Submit Review"
              )}
            </motion.button>
          </div>

          {product?.reviews && product.reviews.length > 0 ? (
            <h2 className=" text-white font-semibold mb-2 text-2xl">
              All Reviews
            </h2>
          ) : (
            <h2 className=" text-white font-semibold mb-2 text-2xl">
              No Reviews Found
            </h2>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {product?.reviews?.map((r, i) => (
              <div
                key={i}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 flex items-center gap-3">
                  {r.user.image ? (
                    <Image
                      src={r.user.image}
                      alt={r.user.name || "User"}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full border object-cover"
                    />
                  ) : (
                    <FaUserCircle className="h-12 w-12 text-gray-500" />
                  )}

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {r.user.name}
                    </h3>

                    <div className="mt-1 flex items-center gap-1 text-yellow-400">
                      {[1, 2, 3, 4, 5].map((i) =>
                        i <= r.rating ? (
                          <FaStar key={i} className="text-sm" />
                        ) : (
                          <FaRegStar
                            key={i}
                            className="text-sm text-gray-300"
                          />
                        ),
                      )}
                    </div>
                  </div>
                </div>

                <p className="mb-4 line-clamp-4 text-sm leading-6 text-gray-600">
                  {r.comment}
                </p>

                {r.image && (
                  <div className="overflow-hidden rounded-xl">
                    <Image
                      src={r.image}
                      alt="Review"
                      width={400}
                      height={300}
                      className="h-56 w-full rounded-xl object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
