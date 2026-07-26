"use client";

import UseGetAllOrders from "./hooks/UseGetAllOrders";
import UseGetAllProducts from "./hooks/UseGetAllProducts";
import UseGetAllVendor from "./hooks/UseGetAllVendor";
import UseGetCurrentUser from "./hooks/UseGetCurrentUser";

function InitUser() {
  UseGetCurrentUser();
  UseGetAllVendor();
  UseGetAllProducts();
  UseGetAllOrders();
  return null;
}

export default InitUser;
