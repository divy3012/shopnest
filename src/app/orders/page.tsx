"use client";

import UseGetAllOrders from "@/hooks/UseGetAllOrders";
import UseGetCurrentUser from "@/hooks/UseGetCurrentUser";
import { AppDispatch, RootState } from "@/redux/store";
import { setAllOrdersData } from "@/redux/userSlice";
import axios from "axios";
import { motion } from "motion/react";
import { useState } from "react";
import { FiTruck } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

function page() {
  UseGetAllOrders();
  UseGetCurrentUser();
  const { allOrdersData } = useSelector((state: RootState) => state.user);
  const { userData } = useSelector((state: RootState) => state.user);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [trackOrderModel, setTrackOrderModel] = useState<any | null>(null);
  const dispatch = useDispatch<AppDispatch>();

  const orders = Array.isArray(allOrdersData)
    ? allOrdersData.filter(
        (o) => String(o.buyer?._id) === String(userData?._id),
      )
    : [];

  const formatDate = (date: string) => {
    if (!date) return;

    const d = new Date(date);
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isCancelDisabled = (order: any) =>
    order.isPaid === true && order.paymentMethod === "stripe";

  const status = ["pending", "confirmed", "shipped", "delivered"];

  const handleCancelOrder = async (orderId: string) => {
    try {
      await axios.post("/api/order/cancel-order", { orderId });
      const updatedOrder = allOrdersData.map((o: any) =>
        o._id == orderId ? { ...o, orderStatus: "cancelled" } : o,
      );
      dispatch(setAllOrdersData(updatedOrder));
      setSelectedOrder(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleReturnOrder = async (orderId: string) => {
    try {
      const result = await axios.post("/api/order/return", { orderId });
      const updatedOrder = allOrdersData.map((o: any) =>
        o._id == orderId
          ? {
              ...o,
              orderStatus: "returned",
              returnedAmount: result.data.returnedAmount,
            }
          : o,
      );
      dispatch(setAllOrdersData(updatedOrder));
      setSelectedOrder(null);
    } catch (error) {
      console.log(error);
    }
  };

  const isEligible = (deliveryDate: string, replacementDays: number) => {
    if (!deliveryDate || !replacementDays) return false;

    const deliveredAt = new Date(deliveryDate).getTime();

    const expiry = deliveredAt + replacementDays * 24 * 60 * 60 * 1000;

    return Date.now() <= expiry;
  };

  const remainingDays = (deliveryDate: string, replacementDays: number) => {
    if (!deliveryDate || !replacementDays) return false;

    const deliveredAt = new Date(deliveryDate).getTime();

    const expiry = deliveredAt + replacementDays * 24 * 60 * 60 * 1000;

    const deff = expiry - Date.now();

    if (deff <= 0) return 0;

    return Math.ceil(deff / (24 * 60 * 60 * 1000));
  };

  const returnEndDate = (deliveryDate: string, replacementDays: number) => {
    if (!deliveryDate || !replacementDays) return false;

    const deliveredAt = new Date(deliveryDate);

    deliveredAt.setDate(deliveredAt.getDate() + replacementDays);

    return deliveredAt;
  };

  const trackStep = (currentStatus: string) => {
    const currentIndex = status.indexOf(currentStatus);

    return (
      <div className="relative pl-6">
        {/* Vertical Line */}
        <div className="absolute left-2 top-2 h-[calc(100%-16px)] w-0.5 bg-gray-700"></div>

        {status.map((s, i) => {
          const active = i <= currentIndex;

          return (
            <div key={i} className="relative mb-8 flex items-center">
              {/* Circle */}
              <div
                className={`z-10 h-4 w-4 rounded-full border-2 ${
                  active
                    ? "border-blue-500 bg-blue-500 shadow-lg shadow-blue-500/40"
                    : "border-gray-600 bg-gray-700"
                }`}
              ></div>

              {/* Status Text */}
              <span
                className={`ml-4 text-sm font-medium ${
                  active ? "text-white" : "text-gray-500"
                }`}
              >
                {s.toUpperCase()}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900  text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className=" font-bold text-2xl">My Orders</h1>
            <p className=" text-sm text-gray-300">All orders placed by you</p>
          </div>
          <div>
            <p className=" text-sm text-gray-300">{orders.length} Orders</p>
          </div>
        </div>
        <div className="hidden lg:block bg-white/5 border border-white/10 rounded-xl shadow-xl shadow-black/40 overflow-auto">
          <table className="w-full text-left">
            <thead className=" bg-white/5 border-b border-white/10 text-gray-300 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-4">Order ID</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Product</th>
                <th className="px-4 py-4">Vendor</th>
                <th className="px-4 py-4">Payment</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Total</th>
                <th className="px-4 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.length !== 0 ? (
                orders.map((order, index) => (
                  <tr
                    key={index}
                    className=" border-t border-white/5 hover:border-white/10 transition-all duration-200"
                  >
                    <td className="px-4 py-4 text-sm">
                      #{String(order._id).slice(-8)}
                    </td>
                    <td className="px-4 py-4 text-sm text-nowrap">
                      {formatDate(String(order.createdAt))}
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
                    <td className="px-4 py-4 text-sm ">
                      {order.productVendor.shopName}
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <div className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase text-white">
                        {order.paymentMethod}
                      </div>
                      <div
                        className={`mt-2 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                          order.isPaid
                            ? "bg-green-500/20 text-green-400"
                            : "bg-yellow-500/20 text-yellow-400"
                        }`}
                      >
                        {order.isPaid ? "Paid" : "Pending"}
                      </div>
                    </td>
                    <td className="px-4 py4 text-sm">
                      {order.orderStatus.toUpperCase()}
                    </td>
                    <td className="px-4 py4 text-sm text-green-300 font-semibold text-right">
                      ₹{order.totalAmount}
                    </td>
                    <td className="px-4 py-4 flex justify-center">
                      {order.orderStatus === "cancelled" && (
                        <span className=" text-red-400 font-semibold capitalize">
                          Cancelled
                        </span>
                      )}
                      {order.orderStatus === "returned" && (
                        <span className=" text-orange-400 font-semibold capitalize">
                          Returned{" "}
                          <span className="flex flex-col gap-1">
                            <span className=" text-white text-nowrap">
                              Return Amount : {order.returnedAmount}
                            </span>
                          </span>
                        </span>
                      )}

                      {order.orderStatus !== "cancelled" &&
                        order.orderStatus !== "returned" && (
                          <div className="flex gap-2">
                            <button
                              className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-nowrap"
                              onClick={() => setSelectedOrder(order)}
                            >
                              Check Details
                            </button>
                            <button
                              disabled={order.orderStatus === "delivered"}
                              className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center gap-0.5 text-nowrap"
                              onClick={() => setTrackOrderModel(order)}
                            >
                              {order.orderStatus === "delivered" ? (
                                "Delivered"
                              ) : (
                                <>
                                  <FiTruck />
                                  Track Order
                                </>
                              )}
                            </button>
                          </div>
                        )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className=" text-center p-6 text-gray-400" colSpan={8}>
                    {" "}
                    No Orders Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className=" lg:hidden space-y-4">
          {orders.length !== 0 ? (
            orders.map((order, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <div className="flex justify-between">
                  <div>
                    <div className=" text-sm text-gray-300">
                      #{String(order._id).slice(-8)}
                    </div>
                    <div className=" font-semibold">
                      {formatDate(String(order.createdAt))}
                    </div>
                    <div className="text-sm text-gray-300 mt-1">
                      {order.productVendor.shopName}
                    </div>
                  </div>
                  <div className=" text-green-300 font-bold text-right">
                    {" "}
                    ₹{order.totalAmount}
                  </div>
                </div>
                <div className="flex mt-3 justify-between">
                  <div>
                    <div className=" text-xs text-gray-400">
                      PaymentMethod : {order.paymentMethod.toUpperCase()}
                    </div>
                    <div
                      className={`text-sm font-semibold ${order.isPaid ? "text-green-400" : "text-yellow-400"}`}
                    >
                      {order.isPaid ? "Paid" : "Pending"}
                    </div>
                  </div>
                  <div className=" text-right">
                    <div className=" text-xs text-gray-400">Status</div>
                    <div className=" text-sm font-semibold">
                      {order.orderStatus.toUpperCase()}
                    </div>
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  {order.products.map((p, i) => (
                    <div className=" text-sm text-gray-200" key={i}>
                      {p.product.title}
                    </div>
                  ))}
                </div>
                {order.orderStatus === "cancelled" && (
                  <span className=" text-red-400 font-semibold capitalize">
                    Cancelled
                  </span>
                )}
                {order.orderStatus === "returned" && (
                  <span className=" text-orange-400 font-semibold capitalize">
                    Returned{" "}
                    <div className="flex flex-col gap-1">
                      <span className=" text-white text-nowrap">
                        Return Amount : {order.returnedAmount}
                      </span>
                    </div>
                  </span>
                )}
                {order.orderStatus !== "cancelled" &&
                  order.orderStatus !== "returned" && (
                    <div className="mt-3 flex gap-3">
                      <button
                        className="flex-1 py-2 bg-white/10 rounded"
                        onClick={() => setSelectedOrder(order)}
                      >
                        Check Details
                      </button>
                      <button
                        className="flex-1 flex items-center justify-center gap-1 py-2 rounded bg-white/10"
                        onClick={() => setTrackOrderModel(order)}
                      >
                        {order.orderStatus === "delivered" ? (
                          "Delivered"
                        ) : (
                          <>
                            <FiTruck />
                            Track Order
                          </>
                        )}
                      </button>
                    </div>
                  )}
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className=" text-center text-xl text-white bg-white/5 border border-white/10 rounded-xl p-4"
            >
              No Orders Found
            </motion.div>
          )}
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-linear-to-b from-[#0b1f36] to-[#061526] shadow-[0_20px_60px_rgba(0,0,0,.5)]"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute right-5 top-5 rounded-full p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>

            {/* Header */}
            <div className="border-b border-white/10 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Order Details
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    Order #{String(selectedOrder._id).slice(-8)}
                  </p>

                  <p className="text-xs text-gray-500">
                    {formatDate(String(selectedOrder.createdAt))}
                  </p>
                </div>

                <span
                  className={`rounded-full px-4 py-1 text-sm font-semibold ${
                    selectedOrder.orderStatus === "delivered"
                      ? "bg-green-500/20 text-green-400"
                      : selectedOrder.orderStatus === "cancelled"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-blue-500/20 text-blue-400"
                  }`}
                >
                  {selectedOrder.orderStatus.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Products */}
            <div className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Ordered Products
              </h3>

              <div className="space-y-4">
                {selectedOrder.products.map((p: any, i: number) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                  >
                    <div>
                      <h4 className="max-w-md truncate font-semibold text-white">
                        {p.product.title}
                      </h4>

                      <p className="mt-2 text-sm text-gray-400">
                        Quantity : {p.quantity}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-green-400">
                        ₹ {p.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Invoice */}
            <div className="mx-6 rounded-xl border border-white/10 bg-slate-900/40 p-5">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Invoice Summary
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>Product Total</span>
                  <span>₹ {selectedOrder.productTotal}</span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Delivery Charge</span>
                  <span>₹ {selectedOrder.deliveryCharge}</span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Service Charge</span>
                  <span>₹ {selectedOrder.serviceCharge}</span>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between text-xl font-bold text-green-400">
                    <span>Total</span>
                    <span>₹ {selectedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Note */}
            {selectedOrder.isPaid &&
              selectedOrder.paymentMethod === "stripe" && (
                <div className="mx-6 mt-6 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4">
                  <p className="mb-3 text-yellow-300 font-semibold">
                    ⚠️ Important Information
                  </p>

                  <ul className="list-disc space-y-2 pl-5 text-sm text-yellow-200">
                    <li>Online payment (Stripe) orders cannot be cancelled.</li>

                    <li>Products can only be returned after delivery.</li>

                    <li>Refund includes only the product amount.</li>

                    <li>Delivery & service charges are non-refundable.</li>
                  </ul>
                </div>
              )}

            {/* Footer */}
            <div className="sticky bottom-0 mt-6 grid grid-cols-1 sm:grid-cols-3  gap-3 border-t border-white/10 bg-[#061526] p-6">
              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
              >
                Close
              </button>

              <button
                onClick={() => {
                  setTrackOrderModel(selectedOrder);
                  setSelectedOrder(null);
                }}
                disabled={selectedOrder.orderStatus === "delivered"}
                className={`flex items-center gap-2 rounded-lg  px-5 py-2.5 font-semibold text-white transition ${selectedOrder.orderStatus === "delivered" ? "bg-green-500/20 text-green-400 cursor-not-allowed " : "bg-blue-600 hover:bg-blue-700"}`}
              >
                {selectedOrder.orderStatus === "delivered" ? (
                  "Delivered"
                ) : (
                  <>
                    <FiTruck />
                    Track Order
                  </>
                )}
              </button>

              {selectedOrder.orderStatus !== "delivered" ? (
                <button
                  disabled={isCancelDisabled(selectedOrder)}
                  className={`rounded-lg px-5 py-2.5 font-semibold transition ${
                    isCancelDisabled(selectedOrder)
                      ? "cursor-not-allowed border border-gray-700 bg-gray-800 text-gray-500"
                      : "border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-600 hover:text-white"
                  }`}
                  onClick={() => handleCancelOrder(selectedOrder._id)}
                >
                  Cancel Order
                </button>
              ) : (
                <>
                  {selectedOrder.products.map((p: any, i: number) => {
                    const replacementDays = p.product?.replacementDays || 0;
                    const eligible = isEligible(
                      selectedOrder.deliveryDate,
                      replacementDays,
                    );
                    const remining = remainingDays(
                      selectedOrder.deliveryDate,
                      replacementDays,
                    );
                    const returnDate = returnEndDate(
                      selectedOrder.deliveryDate,
                      replacementDays,
                    );

                    return (
                      <div
                        className="flex md:flex-row flex-col justify-between items-center px-3 py-2 rounded ml-2 bg-white/5"
                        key={i}
                      >
                        <div>
                          <p className="text-xs text-gray-300">
                            {p.product.title}
                          </p>

                          {eligible ? (
                            <>
                              <p className="text-xs text-yellow-400">
                                Return Available for {remining} day
                              </p>

                              {returnDate && (
                                <p className="text-[11px] text-gray-400">
                                  Return Till:{" "}
                                  {returnDate.toLocaleDateString("en-IN")}
                                </p>
                              )}
                            </>
                          ) : (
                            <p className="text-xs text-red-400">
                              Return Window Closed
                            </p>
                          )}
                        </div>
                        {eligible && (
                          <button
                            className="mx-3 rounded-lg bg-yellow-500 px-4 py-2 text-black font-semibold"
                            onClick={() => handleReturnOrder(selectedOrder._id)}
                          >
                            Return
                          </button>
                        )}
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {trackOrderModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#061526] p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={() => setTrackOrderModel(null)}
              className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>

            <h2 className="mb-6 text-2xl font-bold text-white">Track Order</h2>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Delivery Address
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Buyer</span>
                  <span className="font-medium text-white">
                    {trackOrderModel.address.name}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Phone</span>
                  <span className="font-medium text-white">
                    {trackOrderModel.address.phone}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Address</span>
                  <span className="text-right text-white">
                    {trackOrderModel.address.address}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">City</span>
                  <span className="text-white">
                    {trackOrderModel.address.city}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Pincode</span>
                  <span className="text-white">
                    {trackOrderModel.address.pincode}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Order Timeline
              </h3>

              {trackStep(trackOrderModel.orderStatus)}
            </div>

            <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
              <button
                onClick={() => setTrackOrderModel(null)}
                className="rounded-lg bg-red-500/10 border border-red-500/30 px-5 py-2.5 text-sm font-semibold text-red-400 transition-all  hover:bg-red-500 hover:text-white w-full"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default page;
