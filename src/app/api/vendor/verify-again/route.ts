import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const { shopName, shopAddress, gstNumber } = await req.json();
    if (!shopAddress || !shopName || !gstNumber) {
      return NextResponse.json(
        { message: "All fields are requires" },
        { status: 400 },
      );
    }
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ message: "UnAuthorized" }, { status: 401 });
    }

    const updatedVendor = await User.findOneAndUpdate(
      { email: session.user.email },
      {
        shopName,
        shopAddress,
        gstNumber,
        verificationStatus: "pending",
        requestedAt: new Date(),
        isApproved: false,
        rejectedReason: null,
      },
      { new: true },
    );

    if (!updatedVendor) {
      return NextResponse.json(
        { message: "Vendor Not Found" },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { message: "Verify again  successfully submitted", updatedVendor },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: `verify again error ${error}` },
      { status: 500 },
    );
  }
}
