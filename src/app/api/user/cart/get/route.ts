import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();
    const session = await auth();
    if (!session || !session.user?.id || !session.user.email) {
      return NextResponse.json(
        { message: "Unauthorized user" },
        { status: 400 },
      );
    }

    const user = await User.findById(session.user.id).populate("carts.product");

    if (!user) {
      return NextResponse.json({ message: "User Not Found" }, { status: 400 });
    }

    return NextResponse.json({ cart: user.carts }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: `get cart error ${error}` },
      { status: 500 },
    );
  }
}
