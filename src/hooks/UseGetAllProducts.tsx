"use client";

import { AppDispatch } from "@/redux/store";
import { setAllProductsData } from "@/redux/vendorSlice";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

function UseGetAllProducts() {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const result = await axios.get("/api/vendor/all-product");
        dispatch(setAllProductsData(result.data));
      } catch (error) {
        console.log(error);
        dispatch(setAllProductsData([]));
      }
    };
    fetchAllProducts();
  }, []);
}

export default UseGetAllProducts;
