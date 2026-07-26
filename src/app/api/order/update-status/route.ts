import connectDb from "@/lib/connectDb";
import { sendDeliveryOtpMail } from "@/lib/mailer";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const { orderId, status } = await req.json();

    const order = await Order.findById(orderId).populate("buyer");

    if (!orderId) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }
    if (status === "confirmed" || status === "shipped") {
      order.orderStatus = status;
      await order.save();
      return NextResponse.json(
        { message: "Order status updated" },
        { status: 200 },
      );
    }

    if (status === "delivered") {
      const otp = await Math.floor(1000 + Math.random() * 9000).toString();
      order.deliveryOtp = otp;
      order.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
      await order.save();
      const email = order.buyer.email;
      if (!email) {
        return NextResponse.json(
          { message: "Email not found" },
          { status: 400 },
        );
      }
      await sendDeliveryOtpMail(email, otp);
      return NextResponse.json(
        { message: "Send Email Successfully " },
        { status: 200 },
      );
    }

    return NextResponse.json({ message: "Invalid status" }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { message: `order status update error ${error}` },
      { status: 500 },
    );
  }
}
