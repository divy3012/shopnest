import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import Product from "@/models/product.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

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

    const { productId, quantity } = await req.json();

    if (!productId) {
      return NextResponse.json(
        { message: "ProductId is required" },
        { status: 400 },
      );
    }

    const user = await User.findById(session.user.id);

    if (!user) {
      return NextResponse.json({ message: "User Not Found" }, { status: 400 });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Product Not Found" },
        { status: 400 },
      );
    }

    const existingProduct = user.carts.find(
      (item: any) => item.product.toString() === productId.toString(),
    );

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      user.carts.push({
        product: product._id,
        quantity,
      });
    }
    await user.save();

    return NextResponse.json(
      { message: "Product added in cart" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: `product added in cart error ${error}` },
      { status: 500 },
    );
  }
}
