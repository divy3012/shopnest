import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import Order from "@/models/order.model";
import Product from "@/models/product.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const session = await auth();
    if (!session || !session.user?.id || !session.user.email) {
      return NextResponse.json(
        { message: "Unauthorized user" },
        { status: 400 },
      );
    }

    const userId = session.user.id;

    const {
      productId,
      quantity,
      address,
      amount,
      deliveryCharge,
      serviceCharge,
    } = await req.json();

    if (!productId || !quantity) {
      return NextResponse.json(
        { message: "ProductId and Quanitty are required" },
        { status: 400 },
      );
    }

    if (
      !address.name ||
      !address.phone ||
      !address.address ||
      !address.city ||
      !address.pincode
    ) {
      return NextResponse.json(
        { message: "All Address fields are required" },
        { status: 400 },
      );
    }

    if (
      typeof amount !== "number" ||
      typeof deliveryCharge !== "number" ||
      typeof serviceCharge !== "number"
    ) {
      return NextResponse.json({ message: "Invalid data" }, { status: 400 });
    }

    const user = await User.findById(userId);

    if (!user || !user.carts) {
      return NextResponse.json(
        { message: "User and Cart not found" },
        { status: 400 },
      );
    }

    const cartItem = user.carts.find(
      (item: any) => item.product._id.toString() === productId.toString(),
    );

    if (!cartItem) {
      return NextResponse.json({ message: "Item not found" }, { status: 400 });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 400 },
      );
    }

    if (product.stock < quantity) {
      return NextResponse.json(
        { messsage: `Insufficient stock for ${product.title}` },
        { status: 400 },
      );
    }

    const productTotal = product.price * quantity;

    const order = await Order.create({
      buyer: userId,
      products: [
        {
          product: product._id,
          quantity,
          price: product.price,
        },
      ],
      productVendor: product.vendor,
      productTotal,
      deliveryCharge,
      serviceCharge,
      totalAmount: amount,
      paymentMethod: "stripe",
      orderStatus: "pending",
      returnedAmount: 0,
      isPaid: false,
      address,
    });

    await Product.findByIdAndUpdate(productId, { $inc: { stock: -quantity } });

    user.carts = user.carts.filter(
      (item: any) => item.product._id.toString() !== productId.toString(),
    );

    user.orders.push(product._id);

    await user.save();

    const stripeSession = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order-success`,

      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order-cancel`,

      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: product.title,
            },
            unit_amount: Math.round(amount * 1000),
          },
          quantity: 1,
        },
      ],
      metadata: {
        orderId: order._id.toString(),
        productId: product._id.toString(),
      },
    });

    return NextResponse.json({ url: stripeSession.url }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: `online payment failed ${error} ` },
      { status: 500 },
    );
  }
}
