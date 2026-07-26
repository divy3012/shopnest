import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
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

    const { productId } = await req.json();

    if (!productId) {
      return NextResponse.json({ message: "Invalid Data" }, { status: 400 });
    }

    const user = await User.findById(session.user.id);

    if (!user || !user.carts) {
      return NextResponse.json({ message: "User Not Found" }, { status: 400 });
    }

    user.carts = user.carts.filter(
      (item: any) => item.product.toString() !== productId.toString(),
    );

    await user.save();

    return NextResponse.json({ message: "Cart Removed" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: `cart removed error ${error}` },
      { status: 500 },
    );
  }
}
