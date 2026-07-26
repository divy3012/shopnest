import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const session = await auth();
    if (!session || !session.user?.id || !session.user?.email) {
      return NextResponse.json(
        { message: "Unauthoorized User" },
        { status: 400 },
      );
    }

    const { withUserId } = await req.json();

    if (!withUserId) {
      return NextResponse.json(
        { message: "user id is required" },
        { status: 400 },
      );
    }

    const user = await User.findById(session?.user?.id).populate(
      "chats.with",
      "name image role shopName",
    );

    if (!user) {
      return NextResponse.json(
        { message: "user  is required" },
        { status: 400 },
      );
    }

    const chat = user.chats.find(
      (c: any) => String(c.with._id) === String(withUserId),
    );

    return NextResponse.json(chat?.messages || []);
  } catch (error) {
    return NextResponse.json(
      { message: `get chat error ${error}` },
      { status: 500 },
    );
  }
}
