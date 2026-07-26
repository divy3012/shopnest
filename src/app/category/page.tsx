"use client";

import ProductCard from "@/component/ProductCard";
import { RootState } from "@/redux/store";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function CategoryPage() {
  const categoryList = [
    { label: "all", icon: "🗂️" },
    { label: "Fashion & Lifestyle", icon: "👗" },
    { label: "Electronics & Gadgets", icon: "📱" },
    { label: "Home & Living", icon: "🏠" },
    { label: "Beauty & Personal Care", icon: "💄" },
    { label: "Toys, Kids & Baby", icon: "🧸" },
    { label: "Food & Grocery", icon: "🛒" },
    { label: "Sports & Fitness", icon: "🏀" },
    { label: "Automotive Accessories", icon: "🚗" },
    { label: "Gifts & Handicrafts", icon: "🎁" },
    { label: "Books & Stationery", icon: "📚" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedShop, setSelectedShop] = useState("all");
  const [search, setSearch] = useState("");
  const [shopSearch, setShopSearch] = useState("");
  const { allVendorData } = useSelector((state: RootState) => state.vendor);
  const [apiProducts, setApiProducts] = useState<any[]>([]);
  const [displayProducts, setDisplayProducts] = useState<any[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat) {
      setSelectedCategory(cat);
    }
    setReady(true);
  }, []);

  const fetchProducts = async () => {
    try {
      const params = new URLSearchParams();
      if (search) {
        params.append("query", search);
      }
      if (selectedCategory !== "all") {
        params.append("category", selectedCategory);
      }
      if (selectedShop !== "all") {
        params.append("shop", selectedShop);
      }

      const result = await axios.get(`/api/search?${params.toString()}`);
      setDisplayProducts(result.data.products);
    } catch (error: any) {
      console.log(error.response.data.message);
    }
  };

  useEffect(() => {
    if (!ready) return;
    fetchProducts();
  }, [selectedCategory, search, selectedShop, ready]);

  const filterSearchShop = !shopSearch
    ? []
    : allVendorData.filter((v: any) =>
        v.shopName.toLowerCase().includes(shopSearch.toLowerCase()),
      );

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 text-white px-4 py-6">
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className=" text-2xl md:text-3xl font-bold">
          Browse Products by Categories
        </h1>
        <p className=" text-gray-300 text-sm">
          Filter by category, shop or search your favorite{" "}
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-1 bg-white/10 border border-white/20 rounded-xl p-4 space-y-6">
          <input
            type="text"
            placeholder="Search Products..."
            className="w-full px-3 py-2 rounded bg-black border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setSearch(e.target.value)}
            value={search}
          />

          <div className=" space-y-2 max-h-64 overflow-y-auto">
            {categoryList.map((cat) => (
              <button
                key={cat.label}
                className={`w-full gap-2 px-3 py-2 rounded ${selectedCategory === cat.label ? "bg-blue-600" : "bg-white/10 hover:bg-white/20"}`}
                onClick={() => {
                  setSelectedCategory(cat.label);
                  setSelectedShop("all");
                  setShopSearch("");
                }}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Search Shop..."
            className="w-full px-3 py-2 rounded bg-black border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setShopSearch(e.target.value)}
            value={shopSearch}
          />
          {shopSearch && (
            <div className=" bg-black border border-white/20 max-h-48 overflow-y-auto rounded">
              {filterSearchShop.map((v: any) => (
                <button
                  key={v._id}
                  className="w-full block hover:bg-white/10 px-3 py-2 text-left"
                  onClick={() => {
                    setShopSearch("");
                    setSelectedShop(v._id);
                  }}
                >
                  {v.shopName}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="md:col-span-3">
          {displayProducts.length === 0 ? (
            <div className=" text-center mt-10 text-gray-300">
              No Products Found
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {displayProducts.map((p: any) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CategoryPage;
