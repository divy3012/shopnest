"use client";

import axios from "axios";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function page() {
  const [cart, setCart] = useState<any[]>([]);
  const router = useRouter();

  const getCart = async () => {
    try {
      const result = await axios.get("/api/user/cart/get");
      setCart(result.data.cart || []);
    } catch (error: any) {
      console.log(error.response.data.message);
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    try {
      const result = await axios.post("/api/user/cart/update", {
        productId,
        quantity,
      });
      getCart();
    } catch (error: any) {
      console.log(error.response.data.message);
    }
  };

  const handleRemove = async (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product._id !== productId));
    await axios.post("/api/user/cart/remove", { productId });
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-950 via-gray-900 to-black px-6">
        <div className="max-w-md w-full text-center bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10 shadow-2xl">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-500/10 border border-blue-500/20">
            <ShoppingCart className="h-12 w-12 text-blue-400" />
          </div>

          <h1 className="mt-6 text-4xl font-bold text-white">
            Your Cart is Empty
          </h1>

          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700  text-md  shadow-lg shadow-blue-500/30"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  bg-linear-to-br from-gray-900 via-black to-gray-900 p-6 text-white">
      <div className="max-w-5xl mx-auto space-y-4">
        {cart.map((item, index) => (
          <div key={index} className=" bg-white/10 p-4 rounded-lg flex gap-4">
            <Image
              src={item.product.image1}
              alt={item.product.title}
              width={100}
              height={100}
            />
            <div className="flex-1">
              <h3 className=" font-bold">{item.product.title}</h3>
              <p className=" text-gray-300">₹ {item.product.price}</p>
              <div className="flex gap-2 mt-2">
                <button
                  className="border border-gray-600 rounded px-2"
                  onClick={() =>
                    handleUpdateQuantity(item.product._id, item.quantity - 1)
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className="border border-gray-600 rounded px-2"
                  onClick={() =>
                    handleUpdateQuantity(item.product._id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
              <span className=" font-semibold md:hidden">
                ₹ {item.product.price * item.quantity}
              </span>
              <div className="w-full flex items-center justify-start gap-4">
                <button
                  onClick={() => router.push(`/checkout/${item.product._id}`)}
                  className="mt-3  rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl "
                >
                  Checkout
                </button>
                <button
                  className="mt-3 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-red-700 hover:shadow-lg "
                  onClick={() => handleRemove(item.product._id)}
                >
                  Remove
                </button>
              </div>
            </div>
            <div className=" font-semibold hidden md:flex">
              ₹ {item.product.price * item.quantity}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default page;
