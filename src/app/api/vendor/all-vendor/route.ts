import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();
    const vendor = await User.find({ role: "vendor" })
      .populate("vendorProducts")
      .sort({ createdAt: -1 });
    if (!vendor) {
      return NextResponse.json(
        { message: "Vendor not found" },
        { status: 400 },
      );
    }
    return NextResponse.json({ vendor }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: `get all vendor error ${error}` },
      { status: 500 },
    );
  }
}
