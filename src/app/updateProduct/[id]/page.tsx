"use client";

import { RootState } from "@/redux/store";
import axios from "axios";
import { motion } from "motion/react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiUpload } from "react-icons/fi";
import { useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";

function UpdateProduct() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [isWearable, setIsWearable] = useState(false);
  const [sizes, setSizes] = useState<string[]>([]);
  const [replacementDays, setReplacementDays] = useState("");
  const [warranty, setWarranty] = useState("");
  const [freeDelivery, setFreeDelivery] = useState(false);
  const [payOnDelivery, setPayOnDelivery] = useState(false);
  const [preview1, setPreview1] = useState<string | null>(null);
  const [preview2, setPreview2] = useState<string | null>(null);
  const [preview3, setPreview3] = useState<string | null>(null);
  const [preview4, setPreview4] = useState<string | null>(null);
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [image3, setImage3] = useState<File | null>(null);
  const [image4, setImage4] = useState<File | null>(null);
  const [detailsPoints, setDetailsPoints] = useState<string[]>([]);
  const [currentPoint, setCurrentPoint] = useState("");
  const [pointIndex, setPointIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const params = useParams();
  const productId = params.id as string;

  const { allProductsData } = useSelector((state: RootState) => state.vendor);

  const product = allProductsData?.find(
    (p) => String(p._id) === String(productId),
  );

  useEffect(() => {
    if (!product) return;

    setTitle(product.title);
    setDescription(product.description);
    setPrice(String(product.price));
    setStock(String(product.stock));
    setCategory(product.category);
    setIsWearable(Boolean(product.isWearable));
    setSizes(product.sizes || []);
    setReplacementDays(
      product.replacementDays ? String(product.replacementDays) : "",
    );
    setFreeDelivery(Boolean(product.freeDelivery));
    setWarranty(product.warranty || "");
    setPayOnDelivery(Boolean(product.payOnDelivery));
    setDetailsPoints(product.detailsPoints || []);
    setPointIndex(product.detailsPoints.length || 0);
    setPreview1(product.image1);
    setPreview2(product.image2);
    setPreview3(product.image3);
    setPreview4(product.image4);
  }, []);

  const handleSubmit = async () => {
    if (isWearable && sizes.length === 0) {
      alert("Size Selected");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("productId", productId);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append(
      "category",
      category === "Others" ? customCategory : category,
    );
    formData.append("isWearable", String(isWearable));
    sizes.forEach((size) => formData.append("sizes", size));

    formData.append("replacementDays", replacementDays);
    formData.append("freeDelivery", String(freeDelivery));
    formData.append("warranty", warranty);
    formData.append("payOnDelivery", String(payOnDelivery));

    detailsPoints.forEach((point) => {
      formData.append("detailsPoints", point);
    });

    if (image1 && image2 && image3 && image4) {
      formData.append("image1", image1!);
      formData.append("image2", image2!);
      formData.append("image3", image3!);
      formData.append("image4", image4!);
    }
    try {
      const result = await axios.post("/api/vendor/update-product", formData);

      setLoading(false);
      router.push("/");
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const categories = [
    "Fashion & Lifestyle",
    "Electronics & Gadgets",
    "Home & Living",
    "Beauty & Personal Care",
    "Toys, Kids & Baby",
    "Food & Grocery",
    "Sports & Fitness",
    "Automotive Accessories",
    "Gifts & Handicrafts",
    "Books & Stationery",
    "Others",
  ];

  const sizeOptions = ["XS", "S", "M", "L", "XL", "2XL", "3xl", "4XL"];

  const toggleSize = (size: string) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };

  const handleAddPoint = () => {
    if (!currentPoint.trim()) return;
    setDetailsPoints((prev) => {
      const updated = [...prev];
      updated[pointIndex] = currentPoint;
      return updated;
    });
    setCurrentPoint("");
    setPointIndex((prev) => prev + 1);
  };

  const handleRemove = (i: number) => {
    setDetailsPoints((prev) => prev.filter((_, index) => index !== i));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 text-white px-4 pt-20 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className=" max-w-3xl mx-auto bg-white/10 rounded-2xl shadow-xl backdrop-blur-xl p-6 sm:p-10 border border-white/20"
      >
        <h1 className=" text-2xl sm:text-3xl font-bold mb-6">
          Add New Product
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            className="p-3 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Product Title"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
          <input
            type="number"
            className="p-3 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Price"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
          />
          <input
            type="number"
            className="p-3 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Product Quantity"
            onChange={(e) => setStock(e.target.value)}
            value={stock}
          />
          <select
            className="p-3 bg-white/10 border border-white/20 rounded text-white"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option className="text-gray-800">Select Category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat} className="text-gray-900">
                {cat}
              </option>
            ))}
          </select>
        </div>
        {category === "Others" && (
          <input
            type="text"
            className="mt-4 w-full p-3 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setCustomCategory(e.target.value)}
            value={customCategory}
            placeholder="Enter Custom Category"
          />
        )}
        <textarea
          placeholder="Product Description"
          rows={3}
          className="mt-4 w-full p-3 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
        />
        <div className="flex items-center gap-3 mt-5">
          <input
            type="checkbox"
            className=" w-5 h-5"
            checked={isWearable}
            onChange={() => setIsWearable(!isWearable)}
          />
          <span className=" text-sm">
            This is a wearable / clothing product
          </span>
        </div>
        {isWearable && (
          <div className=" mt-4">
            <p className=" mb-2 text-sm font-semibold">Select Size</p>
            <div className="flex flex-wrap gap-3">
              {sizeOptions.map((size) => (
                <button
                  type="button"
                  className={`px-4 py-1 rounded-full border ${sizes.includes(size) ? "bg-blue-600 border-blue-500" : "bg-white/10 border-white/20"}`}
                  onClick={() => toggleSize(size)}
                  key={size}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <input
            type="text"
            className="p-3 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Replace,emtDays (e.g. 7 days)"
            onChange={(e) => setReplacementDays(e.target.value)}
            value={replacementDays}
          />
          <input
            type="text"
            className="p-3 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Warranty (e.g. 1 year)"
            onChange={(e) => setWarranty(e.target.value)}
            value={warranty}
          />
        </div>
        <div className="flex items-center gap-3 mt-5">
          <input
            type="checkbox"
            className=" w-5 h-5"
            checked={freeDelivery}
            onChange={() => setFreeDelivery(!freeDelivery)}
          />
          <span className=" text-sm">Free Delivery</span>

          <input
            type="checkbox"
            className=" w-5 h-5 ml-5"
            checked={payOnDelivery}
            onChange={() => setPayOnDelivery(!payOnDelivery)}
          />
          <span className=" text-sm">Pay On Delivery</span>
        </div>
        <h3 className="mt-6 mb-3 font-semibold">Upload Images</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <input
              type="file"
              id="img1"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                  return;
                }
                setImage1(file);
                setPreview1(URL.createObjectURL(file));
              }}
            />
            <label
              htmlFor="img1"
              className="p-2 cursor-pointer bg-gray-800 rounded border border-white/20 flex items-center justify-center h-28 hover:border-blue-500"
            >
              {preview1 ? (
                <Image
                  src={preview1}
                  alt="img1"
                  width={120}
                  height={120}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="flex flex-col items-center text-gray-400 text-xs">
                  <FiUpload size={22} />
                  <span>Image 1</span>
                </div>
              )}
            </label>
          </div>
          <div>
            <input
              type="file"
              id="img2"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                  return;
                }
                setImage2(file);
                setPreview2(URL.createObjectURL(file));
              }}
            />
            <label
              htmlFor="img2"
              className="p-2 cursor-pointer bg-gray-800 rounded border border-white/20 flex items-center justify-center h-28 hover:border-blue-500"
            >
              {preview2 ? (
                <Image
                  src={preview2}
                  alt="img2"
                  width={120}
                  height={120}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="flex flex-col items-center text-gray-400 text-xs">
                  <FiUpload size={22} />
                  <span>Image 2</span>
                </div>
              )}
            </label>
          </div>
          <div>
            <input
              type="file"
              id="img3"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                  return;
                }
                setImage3(file);
                setPreview3(URL.createObjectURL(file));
              }}
            />
            <label
              htmlFor="img3"
              className="p-2 cursor-pointer bg-gray-800 rounded border border-white/20 flex items-center justify-center h-28 hover:border-blue-500"
            >
              {preview3 ? (
                <Image
                  src={preview3}
                  alt="img3"
                  width={120}
                  height={120}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="flex flex-col items-center text-gray-400 text-xs">
                  <FiUpload size={22} />
                  <span>Image 3</span>
                </div>
              )}
            </label>
          </div>
          <div>
            <input
              type="file"
              id="img4"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                  return;
                }
                setImage4(file);
                setPreview4(URL.createObjectURL(file));
              }}
            />
            <label
              htmlFor="img4"
              className="p-2 cursor-pointer bg-gray-800 rounded border border-white/20 flex items-center justify-center h-28 hover:border-blue-500"
            >
              {preview4 ? (
                <Image
                  src={preview4}
                  alt="img4"
                  width={120}
                  height={120}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="flex flex-col items-center text-gray-400 text-xs">
                  <FiUpload size={22} />
                  <span>Image 4</span>
                </div>
              )}
            </label>
          </div>
        </div>
        <div className="mt-6">
          <p className=" font-semibold mb-2">Product Details Points</p>
          <div className="flex gap-5">
            <input
              type="text"
              className="flex-1 p-3 rounded bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={`Point ${pointIndex + 1}`}
              onChange={(e) => setCurrentPoint(e.target.value)}
              value={currentPoint}
            />
            <button
              type="button"
              className="px-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
              onClick={handleAddPoint}
            >
              Add Point
            </button>
          </div>
          {detailsPoints.length > 0 && (
            <ul className=" space-y-2">
              {detailsPoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between p-2 bg-white/10 rounded"
                >
                  <span className=" text-sm">
                    {" "}
                    {index + 1}. {point}
                  </span>
                  <button
                    className=" text-red-400 hover:text-red-500"
                    type="button"
                    onClick={() => handleRemove(index)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold mt-8"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? <ClipLoader size={20} color="white" /> : " Add Product"}
        </motion.button>
      </motion.div>
    </div>
  );
}

export default UpdateProduct;
