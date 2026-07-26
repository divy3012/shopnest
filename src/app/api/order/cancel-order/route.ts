import connectDb from "@/lib/connectDb";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const { orderId } = await req.json();
    if (!orderId) {
      return NextResponse.json(
        { message: "OrdeId is required" },
        { status: 400 },
      );
    }
    const order = await Order.findById(orderId);
    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 400 });
    }

    order.orderStatus = "cancelled";
    order.cancelledAt = new Date();
    await order.save();
    return NextResponse.json({ message: "Order Cancelled" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: `order cancelled error ${error}` },
      { status: 500 },
    );
  }
}
