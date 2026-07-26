"use client";

import UseGetAllOrders from "@/hooks/UseGetAllOrders";
import UseGetAllProducts from "@/hooks/UseGetAllProducts";
import UseGetCurrentUser from "@/hooks/UseGetCurrentUser";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function Dashboard() {
  UseGetAllOrders();
  UseGetAllProducts();
  UseGetCurrentUser();
  const { allProductsData } = useSelector((state: RootState) => state.vendor);
  const { allOrdersData, userData } = useSelector(
    (state: RootState) => state.user,
  );

  const vendorProducts = allProductsData.filter(
    (p: any) => String(p.vendor._id || p.vendor) === String(userData?._id),
  );

  const vendorOrders = allOrdersData.filter(
    (o: any) =>
      String(o.productVendor._id || o.productVendor) === String(userData?._id),
  );

  const validOrders = vendorOrders.filter(
    (o: any) => o.orderStatus !== "cancelled" && o.orderStatus !== "returned",
  );

  let totalSales = 0;

  const customers = new Set<string>();
  validOrders.forEach((o: any) => {
    totalSales += o.totalAmount;
    customers.add(String(o.buyer._id || o.buyer));
  });

  const deliveredOrders = vendorOrders.filter(
    (o: any) => o.orderStatus === "delivered",
  );

  const cancelledOrders = vendorOrders.filter(
    (o: any) => o.orderStatus === "cancelled",
  );

  const returnedOrders = vendorOrders.filter(
    (o: any) => o.orderStatus === "returned",
  );

  const remainingOrders = vendorOrders.filter(
    (o: any) => !["delivered", "cancelled", "returned"].includes(o.orderStatus),
  );

  const orderProgress = [
    { name: "Delivered", value: deliveredOrders.length },
    { name: "Pending", value: remainingOrders.length },
    { name: "Cancelled", value: cancelledOrders.length },
    { name: "Returned", value: returnedOrders.length },
  ];
  const COLORS = ["#22c55e", "#3b82f6", "#ef4444", "#f97316"];

  const ordersDataMap: Record<string, number> = {};
  validOrders.forEach((o: any) => {
    const d = new Date(o.createdAt).toLocaleDateString("en-IN");
    ordersDataMap[d] = (ordersDataMap[d] || 0) + 1;
  });

  const ordersByDate = Object.keys(ordersDataMap).map((d) => ({
    date: d,
    orders: ordersDataMap[d],
  }));

  const productsSalesMap: Record<string, number> = {};
  validOrders.forEach((o: any) => {
    o.products.forEach((p: any) => {
      const t = p.product.title || "Unknown";
      productsSalesMap[t] = (productsSalesMap[t] || 0) + p.quantity;
    });
  });

  const productsSales = Object.keys(productsSalesMap).map((t) => ({
    product: t.length > 12 ? t.slice(0, 12) + "..." : t,
    sold: productsSalesMap[t],
  }));

  return (
    <div className="min-h-screen w-full px-4 sm:px-6 py-6 text-white">
      <div className="max-w-full mx-auto space-y-8">
        <h2 className=" text-xl sm:text-2xl font-bold">{userData?.shopName}</h2>
        <p className="text-xs sm:text-sm text-gray-400 break-all">
          {userData?.email}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Statebox title="Customers" value={customers.size} />

          <Statebox title="Products" value={vendorProducts.length} />

          <Statebox title="Orders" value={vendorOrders.length} />

          <Statebox title="Sales" value={`₹ ${totalSales}`} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 h-70 sm:h-122.5">
            <h2 className=" font-semibold text-sm mb-2">Vendor wise Orders</h2>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersByDate}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.12)"
                  strokeOpacity={0.2}
                />
                <XAxis
                  dataKey="date"
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={70}
                  tick={{ fontSize: 10, fill: "#d1d5db" }}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#d1d5db" }}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #374151",
                    borderRadius: "10px",
                    color: "#fff",
                  }}
                />
                <Bar
                  dataKey="orders"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <h2 className=" font-semibold text-sm mb-2">
              Order Status Distribution
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <StatusBox
                label="Delivered"
                value={deliveredOrders.length}
                color="text-green-400"
              />
              <StatusBox
                label="Pending"
                value={remainingOrders.length}
                color="text-blue-400"
              />
              <StatusBox
                label="Cancelled"
                value={cancelledOrders.length}
                color="text-red-400"
              />
              <StatusBox
                label="Returned"
                value={returnedOrders.length}
                color="text-orange-400"
              />
            </div>
            <div className="h-55 sm:h-65">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderProgress}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={70}
                    paddingAngle={4}
                    cornerRadius={6}
                    label={({ name, percent }) =>
                      `${name} ${(percent! * 100).toFixed(0)}%`
                    }
                  >
                    {orderProgress.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid #374151",
                      borderRadius: "10px",
                      color: "#fff",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 h-65 sm:h-80">
          <h2 className=" text-sm font-semibold mb-2">Product Sales</h2>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={productsSales}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.12)"
              />

              <XAxis
                dataKey="product"
                angle={-30}
                textAnchor="end"
                height={70}
                tick={{ fill: "#d1d5db", fontSize: 10 }}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fill: "#d1d5db", fontSize: 10 }}
              />

              <Tooltip
                contentStyle={{
                  background: "#111827",
                  border: "1px solid #374151",
                  borderRadius: "10px",
                }}
              />

              <Line
                type="monotone"
                dataKey="sold"
                stroke="#22c55e"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

function Statebox({ title, value }: { title: string; value: any }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <p className=" text-xs uppercase text-gray-400 text-nowrap">{title}</p>
      <p className=" text-lg sm:text-2xl font-bold mt-1 text-nowrap">{value}</p>
    </div>
  );
}

function StatusBox({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-black/40 border border-white/10 p-3 rounded-lg text-center">
      <p className=" text-xs text-gray-400">{label}</p>
      <p className={`text-lg font-bold ${color}`}>{value} </p>
    </div>
  );
}
