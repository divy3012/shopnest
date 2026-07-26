"use client";

import UseGetAllOrders from "@/hooks/UseGetAllOrders";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";

function UserOrders() {
  const dispatch = useDispatch<AppDispatch>();
  UseGetAllOrders();

  const { allOrdersData } = useSelector((state: RootState) => state.user);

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

  return (
    <div className=" max-w-4xl mx-auto sm:px-6 lg:px-10 text-white px-3 py-6">
      <div className="flex justify-between ">
        <h1 className=" text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-center sm:text-left">
          Vendor Orders
        </h1>
        <p className=" text-gray-300">{allOrdersData.length} Orders</p>
      </div>
      <div className="hidden md:block bg-white/5 rounded-xl border border-white/10 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Order</th>
              <th className=" p-4">Buyer</th>
              <th className=" p-4">Vendor</th>
              <th className=" p-4">Product</th>
              <th className=" p-4">Amount</th>
              <th className=" p-4">Payment</th>
              <th className=" p-4">Status</th>
              <th className=" p-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {allOrdersData.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-400">
                  No Vendor Orders Found
                </td>
              </tr>
            ) : (
              allOrdersData.map((order, index) => (
                <tr
                  key={index}
                  className=" border-t border-white/10 hover:bg-white/5"
                >
                  <td className=" p-4 text-sm">
                    #{String(order._id).slice(-8)}
                  </td>
                  <td className=" p-4 text-sm">
                    {order.address.name}{" "}
                    <div className=" text-xs text-gray-400">
                      {order.address.phone}
                    </div>{" "}
                  </td>
                  <td className="p-4 text-sm">
                    {order.productVendor.shopName}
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
                  <td className="p-4 text-sm">{order.totalAmount}</td>
                  <td className=" p-4 text-sm">
                    {order.paymentMethod.toUpperCase()}
                    <div className=" text-xs text-gray-400">
                      {order.isPaid ? "Paid" : "Pending"}
                    </div>
                  </td>
                  <td className=" p-4 text-sm">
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
                    {order.orderStatus === "shipped" && (
                      <span className=" text-indigo-400 font-semibold capitalize">
                        Shipped
                      </span>
                    )}
                    {order.orderStatus === "confirmed" && (
                      <span className=" text-indigo-400 font-semibold capitalize">
                        Confirmed
                      </span>
                    )}
                    {order.orderStatus === "pending" && (
                      <span className=" text-blue-400 font-semibold capitalize">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className=" p-4 text-nowrap">
                    {formatDate(String(order.createdAt))}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="md:hidden flex flex-col gap-4">
        {allOrdersData.length === 0 ? (
          <div className=" text-gray-400 mt-10 text-center">
            No Vendor Orders Found
          </div>
        ) : (
          allOrdersData.map((order, index) => (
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
              <p className=" text-sm">
                <b>Vendor :</b> {order.productVendor.shopName}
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
                <span className=" text-orange-400 font-semibold capitalize">
                  Returned
                </span>
              )}
              {order.orderStatus === "shipped" && (
                <span className=" text-indigo-400 font-semibold capitalize">
                  Shipped
                </span>
              )}
              {order.orderStatus === "confirmed" && (
                <span className=" text-indigo-400 font-semibold capitalize">
                  Confirmed
                </span>
              )}
              {order.orderStatus === "pending" && (
                <span className=" text-blue-400 font-semibold capitalize">
                  Pending
                </span>
              )}
              <div className=" mt-1.5 text-sm">
                {formatDate(String(order.createdAt))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserOrders;
