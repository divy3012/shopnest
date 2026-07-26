"use client";

import slide1 from "@/assests/slider.png";
import slide2 from "@/assests/slider1.png";
import slide3 from "@/assests/slider2.png";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function Slider() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const slides = [
    {
      image: slide1,
      title: "RUN ON AIR",
      subtitle: "DO IT NOW.",
      description: "Running Shoes",
      button: "DISCOVER",
    },
    {
      image: slide2,
      title: "STYLE & COMFORT",
      subtitle: "NEW COLLECTION",
      description: "Women's Fashion Accessories",
      button: "DISCOVER",
    },
    {
      image: slide3,
      title: "STEP INTO POWER",
      subtitle: "FEEL THE SPEED",
      description: "Smart Gadgets for Smart People",
      button: "DISCOVER",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" relative w-full min-h-[90vh] bg-black text-white mt-0 overflow-hidden pt-0 top-0 md:mt-15">
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className=" absolute inset-0 flex items-center justify-center"
        >
          <Image
            src={slides[current].image}
            alt={slides[current].title}
            className=" object-cover opacity-70"
            fill
          />
          <div className=" absolute inset-0 flex flex-col items-start justify-center px-10 md:px-24 bg-linear-to-r from-black/70 to-transparent">
            <motion.h3
              className="text-sm md:text-base uppercase tracking-widest text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {slides[current].subtitle}
            </motion.h3>
            <motion.h1
              className=" text-4xl md:text-6xl font-bold mb-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {slides[current].description}
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {slides[current].title}
            </motion.p>
            <motion.button
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-medium text-white transition shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/category")}
            >
              {slides[current].button}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default Slider;
