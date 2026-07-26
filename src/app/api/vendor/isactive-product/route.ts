import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import Product from "@/models/product.model";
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

    const { productId, isActive } = await req.json();

    const product = await Product.findByIdAndUpdate(
      productId,
      { isActive },
      { new: true },
    );

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 400 },
      );
    }

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: `update isactive errpr ${error}` },
      { status: 500 },
    );
  }
}
