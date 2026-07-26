"use client";

import UseGetAllOrders from "@/hooks/UseGetAllOrders";
import UseGetCurrentUser from "@/hooks/UseGetCurrentUser";
import { AppDispatch, RootState } from "@/redux/store";
import { setAllOrdersData } from "@/redux/userSlice";
import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function VendorOrders() {
  const dispatch = useDispatch<AppDispatch>();
  UseGetAllOrders();
  UseGetCurrentUser();
  const { allOrdersData } = useSelector((state: RootState) => state.user);
  const { userData } = useSelector((state: RootState) => state.user);
  const [otpModel, setOtpModel] = useState<any | null>(null);
  const [otp, setOtp] = useState("");

  const orders = Array.isArray(allOrdersData)
    ? allOrdersData.filter(
        (o) => String(o.productVendor?._id) === String(userData?._id),
      )
    : [];

  const statusOption = ["pending", "confirmed", "shipped", "delivered"];

  const handleStatusUpdate = async (orderId: string, status: string) => {
    try {
      await axios.post("/api/order/update-status", { orderId, status });
      dispatch(
        setAllOrdersData(
          allOrdersData.map((o: any) =>
            o._id === orderId ? { ...o, orderStatus: status } : o,
          ),
        ),
      );
    } catch (error: any) {
      console.log(error.response.data.message);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      await axios.post("/api/order/verify-delivery-otp", {
        orderId: otpModel._id,
        otp: otp,
      });
      dispatch(
        setAllOrdersData(
          allOrdersData.map((o: any) =>
            o._id === otpModel._id ? { ...o, orderStatus: "delivered" } : o,
          ),
        ),
      );
      setOtpModel(null);
      setOtp("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full sm:px-6 lg:px-10 text-white px-3 py-6">
      <div className="flex justify-between ">
        <h1 className=" text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-center sm:text-left">
          Vendor Orders
        </h1>
        <p className=" text-gray-300">{orders.length} Orders</p>
      </div>
      <div className="hidden md:block bg-white/5 rounded-xl border border-white/10 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Order</th>
              <th className=" p-4">Buyer</th>
              <th className=" p-4">Product</th>
              <th className=" p-4">Payment</th>
              <th className=" p-4">Status</th>
              <th className=" p-4 text-center">Update</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-400">
                  No Vendor Orders Found
                </td>
              </tr>
            ) : (
              orders.map((order, index) => (
                <tr
                  key={index}
                  className=" border-t border-white/10 hover:bg-white/5"
                >
                  <td className=" p-4">#{String(order._id).slice(-8)}</td>
                  <td className=" p-4">
                    {order.address.name}{" "}
                    <div className=" text-xs text-gray-400">
                      {order.address.phone}
                    </div>{" "}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    {order.products.map((p, i) => (
                      <div
                        className=" text-gray-200  max-w-55 truncate"
                        key={i}
                      >
                        {p.product.title}
                      </div>
                    ))}
                  </td>
                  <td className=" p-4">
                    {order.paymentMethod.toUpperCase()}
                    <div className=" text-xs text-gray-400">
                      {order.isPaid ? "Paid" : "Pending"}
                    </div>
                  </td>
                  <td className=" p-4">{order.orderStatus.toUpperCase()}</td>
                  <td className=" p-4">
                    {order.orderStatus === "cancelled" && (
                      <span className=" text-red-400 font-semibold capitalize">
                        Cancelled
                      </span>
                    )}
                    {order.orderStatus === "delivered" && (
                      <span className=" text-green-400 font-semibold capitalize">
                        Delivered
                      </span>
                    )}
                    {order.orderStatus === "returned" && (
                      <span className=" text-orange-400 font-semibold capitalize">
                        Returned
                      </span>
                    )}
                    {order.orderStatus !== "cancelled" &&
                      order.orderStatus !== "delivered" &&
                      order.orderStatus !== "returned" && (
                        <select
                          onChange={async (e) => {
                            if (e.target.value === "delivered") {
                              handleStatusUpdate(
                                String(order._id),
                                "delivered",
                              );
                              setOtpModel(order);
                            } else {
                              handleStatusUpdate(
                                String(order._id),
                                e.target.value,
                              );
                            }
                          }}
                          value={order.orderStatus}
                          className=" bg-white/10 border border-white/20 rounded px-2 py-1 w-full"
                        >
                          {statusOption.map((s, i) => (
                            <option key={i} value={s} className="  bg-black">
                              {s}
                            </option>
                          ))}
                        </select>
                      )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="md:hidden flex flex-col gap-4">
        {orders.length === 0 ? (
          <div className=" text-gray-400 mt-10 text-center">
            No Vendor Orders Found
          </div>
        ) : (
          orders.map((order, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/20 rounded-xl p-4 space-y-2"
            >
              <div className="flex justify-between mb-2">
                <span className=" text-sm">#{String(order._id).slice(-8)}</span>
                <span className=" text-green-300 font-bold">
                  ₹ {order.totalAmount}
                </span>
              </div>
              <p className=" text-sm">
                <b>Buyer Name :</b> {order.address.name}
              </p>
              <p className=" text-xs text-gray-400">{order.address.phone}</p>
              <div className="mt-2 text-sm">
                {order.products.map((p: any, i: any) => (
                  <p key={i}>{p.product.title}</p>
                ))}
              </div>
              <div className="mt-3 text-sm">
                <b>Status :</b> <span>{order.orderStatus.toUpperCase()}</span>
              </div>
              {order.orderStatus === "cancelled" && (
                <span className=" text-red-400 font-semibold capitalize">
                  Cancelled
                </span>
              )}
              {order.orderStatus === "delivered" && (
                <span className=" text-green-400 font-semibold capitalize">
                  Delivered
                </span>
              )}
              {order.orderStatus === "returned" && (
                <span className=" text-red-400 font-semibold capitalize">
                  Returned
                </span>
              )}
              {order.orderStatus !== "cancelled" &&
                order.orderStatus !== "delivered" &&
                order.orderStatus !== "returned" && (
                  <select
                    onChange={async (e) => {
                      if (e.target.value === "delivered") {
                        handleStatusUpdate(String(order._id), "delivered");
                        setOtpModel(order);
                      } else {
                        handleStatusUpdate(String(order._id), e.target.value);
                      }
                    }}
                    value={order.orderStatus}
                    className=" bg-white/10 border border-white/20 rounded px-2 py-1 w-full"
                  >
                    {statusOption.map((s, i) => (
                      <option key={i} value={s} className="  bg-black">
                        {s}
                      </option>
                    ))}
                  </select>
                )}
            </div>
          ))
        )}
      </div>
      {otpModel && (
        <div className=" fixed inset-0 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#061526] w-full max-w-md rounded-xl p-6">
            <h2 className=" text-lg font-semibold mb-3">Enter Delivery Otp</h2>
            <input
              type="text"
              className="w-full bg-white/10 border border-white/20 px-4 py-2 rounded mb-4"
              placeholder="Enter Otp"
              onChange={(e) => setOtp(e.target.value)}
              value={otp}
            />
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded flex items-center justify-center gap-2"
              onClick={handleVerifyOtp}
            >
              Verify
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default VendorOrders;
