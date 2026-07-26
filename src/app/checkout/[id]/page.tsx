"use client";

import axios from "axios";
import { motion } from "motion/react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaStripe } from "react-icons/fa";
import { ClipLoader } from "react-spinners";

function Checkout() {
  const params = useParams();
  const productId = params.id as string;
  const [item, setItem] = useState<any>(null);
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "stripe">("cod");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!productId) {
      return;
    }
    const loadItem = async () => {
      try {
        const result = await axios.get("/api/user/cart/get");
        const foundItem = result.data.cart.find(
          (i: any) => i.product._id === productId,
        );
        if (!foundItem) {
          router.replace("/cart");
        }
        setItem(foundItem);

        if (!foundItem.product.payOnDelivery) {
          setPaymentMethod("stripe");
        }
      } catch (error) {
        console.log(error);
      }
    };
    loadItem();
  }, [productId, router]);

  if (!item) {
    return (
      <div className="min-h-screen bg-linear-to-br from-[#020617] via-black to-[#020617] px-4 py-12 flex items-center justify-center text-3xl">
        Loading...
      </div>
    );
  }

  const totalPrice = item.product.price * item.quantity;
  const deliveryCharge = item.product.freeDelivery ? 0 : 50;
  const serviceCharge = 30;
  const finalTotal = totalPrice + deliveryCharge + serviceCharge;
  const codDisabled = !item.product.payOnDelivery;

  const handlePlaceOrder = async () => {
    if (!name || !phone || !address || !city || !pincode) {
      alert("Please fill all address fields");
      return;
    }
    const payload = {
      productId,
      quantity: item.quantity,
      address: { name, phone, address, city, pincode },
      amount: finalTotal,
      deliveryCharge,
      serviceCharge,
    };
    setLoading(true);
    try {
      if (paymentMethod === "cod") {
        const result = await axios.post("/api/order/cod", payload);
        setLoading(false);
        router.push("/order-success");
      } else {
        const result = await axios.post("/api/order/online", payload);
        window.location.href = result.data.url;
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      router.push("/order-cancel");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#020617] via-black to-[#020617] px-4 py-12 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-5xl bg-white/10 border border-white/20 rounded-3xl backdrop-blur-xl p-6 md:p-10 shadow-2xl grid md:grid-cols-2 gap-8"
      >
        <div className=" space-y-5">
          <h2 className=" text-2xl font-bold text-white">Delivery Address</h2>
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            value={name}
            required
            placeholder="Full Name"
            className="w-full p-3 bg-black/60 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-white/40 transition"
          />
          <input
            type="tel"
            maxLength={10}
            required
            onChange={(e) => setPhone(e.target.value)}
            value={phone}
            placeholder="Phone Number"
            className="w-full p-3 bg-black/60 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-white/40 transition"
          />
          <textarea
            onChange={(e) => setAddress(e.target.value)}
            value={address}
            required
            placeholder="Complete Address"
            className="w-full p-3 bg-black/60 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-white/40 transition"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              onChange={(e) => setCity(e.target.value)}
              value={city}
              required
              placeholder="City"
              className="w-full p-3 bg-black/60 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-white/40 transition"
            />
            <input
              type="text"
              onChange={(e) => setPincode(e.target.value)}
              value={pincode}
              required
              placeholder="Pincode "
              className="w-full p-3 bg-black/60 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-white/40 transition"
            />
          </div>
        </div>
        <div className=" space-y-5">
          <h2 className=" text-2xl font-bold text-white">Order Summary</h2>
          <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
            <Image
              src={item.product.image1}
              alt="image"
              width={120}
              height={120}
              className="h-20
           w-20 rounded-lg object-contain bg-white"
            />
            <div className="flex-1">
              <p className=" font-semibold text-gray-100">
                {item.product.title}
              </p>
              <p className=" text-sm text-gray-300">Qty : {item.quantity}</p>
            </div>
          </div>
          <div className=" space-y-2 text-sm text-gray-300">
            <div className="flex justify-between">
              <span>Price</span>
              <span>₹ {totalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <span>₹ {deliveryCharge}</span>
            </div>
            <div className="flex justify-between">
              <span>Service Charge</span>
              <span>₹ {serviceCharge}</span>
            </div>
            <div className="flex justify-between text-lg text-white border-t border-white/20 pt-3 font-bold">
              <span>Total</span>
              <span>₹ {finalTotal}</span>
            </div>
          </div>
          <div className=" space-y-3">
            <p className=" font-semibold text-white">Payment Method</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                disabled={codDisabled}
                onClick={() => setPaymentMethod("cod")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-4 font-semibold text-lg transition-all duration-300
      ${
        paymentMethod === "cod"
          ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/30 scale-[1.02]"
          : "bg-white/10 border-white/20 text-gray-300 hover:bg-white/20 hover:border-blue-500"
      }
      ${
        codDisabled
          ? "opacity-50 cursor-not-allowed hover:bg-white/10 hover:border-white/20"
          : "cursor-pointer"
      }`}
              >
                💵
                <span>Cash on Delivery</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setPaymentMethod("stripe")}
                className={`flex items-center justify-center gap-3 rounded-xl border px-6 py-4 font-semibold text-lg transition-all duration-300
      ${
        paymentMethod === "stripe"
          ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-[1.02]"
          : "bg-white/10 border-white/20 text-gray-300 hover:bg-white/20 hover:border-indigo-500"
      }`}
              >
                <FaStripe className="text-2xl" />
                <span>Stripe</span>
              </motion.button>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl text-lg font-semibold py-3 hover:opacity-90 transition text-white"
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? (
              <ClipLoader size={20} color="white" />
            ) : paymentMethod === "cod" ? (
              "Place Order"
            ) : (
              "Proceed to Secure Payment"
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

export default Checkout;
