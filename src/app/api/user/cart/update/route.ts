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

    const { productId, quantity } = await req.json();

    if (!productId || quantity < 1) {
      return NextResponse.json({ message: "Invalid Data" }, { status: 400 });
    }

    const user = await User.findById(session.user.id);

    if (!user || !user.carts) {
      return NextResponse.json({ message: "User Not Found" }, { status: 400 });
    }

    const item = user.carts.find(
      (item: any) => item.product.toString() === productId.toString(),
    );

    if (!item) {
      return NextResponse.json({ message: "Item Not Found" }, { status: 400 });
    }

    item.quantity = quantity;
    await user.save();

    return NextResponse.json(
      { message: "Quantity Updated", cart: user.carts },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: `quantity update error ${error}` },
      { status: 500 },
    );
  }
}
