import connectDb from "@/lib/connectDb";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const { otp, orderId } = await req.json();
    if (!otp || !orderId) {
      return NextResponse.json(
        { message: "Otp and OrderId are requred" },
        { status: 400 },
      );
    }
    const order = await Order.findById(orderId);

    if (!orderId) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    if (
      order.deliveryOtp !== otp ||
      !order.otpExpiresAt ||
      order.otpExpiresAt < new Date()
    ) {
      return NextResponse.json({ message: "InvalidOtp" }, { status: 400 });
    }

    order.orderStatus = "delivered";
    order.isPaid = "true";
    order.deliveryDate = new Date();
    order.otpExpiresAt = undefined;
    order.deliveryOtp = undefined;
    await order.save();

    return NextResponse.json(
      { message: "Order delivered successfully" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: `order status update error ${error}` },
      { status: 500 },
    );
  }
}
