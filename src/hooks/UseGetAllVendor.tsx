"use client";

import { AppDispatch } from "@/redux/store";
import { setAllVendorData } from "@/redux/vendorSlice";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

function UseGetAllVendor() {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    const fetchAllVendor = async () => {
      try {
        const result = await axios.get("/api/vendor/all-vendor");
        dispatch(setAllVendorData(result.data.vendor));
      } catch (error) {
        console.log(error);
        dispatch(setAllVendorData([]));
      }
    };
    fetchAllVendor();
  }, []);
}

export default UseGetAllVendor;
