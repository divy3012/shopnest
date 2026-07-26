import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const { shopName, shopAddress, gstNumber } = await req.json();
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ message: "UnAuthorized" }, { status: 401 });
    }

    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      {
        shopName,
        shopAddress,
        gstNumber,
        verificationStatus: "pending",
        requestedAt: new Date(),
      },
      { new: true },
    );

    if (!user) {
      return NextResponse.json({ message: "User Not Found" }, { status: 400 });
    }

    return NextResponse.json(
      { message: "Vendor details successfully submitted", user },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: `vendor details update error ${error}` },
      { status: 500 },
    );
  }
}
