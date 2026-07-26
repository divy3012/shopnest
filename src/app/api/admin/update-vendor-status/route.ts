import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const sesson = await auth();
    const adminUser = await User.findById(sesson?.user?.id);
    if (!adminUser || adminUser.role !== "admin") {
      return NextResponse.json({ message: "Admin not found" }, { status: 403 });
    }

    const { vendorId, status, rejectedReason } = await req.json();

    if (!vendorId || !status) {
      return NextResponse.json(
        { message: "VendorId and status are required" },
        { status: 400 },
      );
    }

    const vendor = await User.findById(vendorId);

    if (status === "approved") {
      ((vendor.verificationStatus = "approved"),
        (vendor.isApproved = true),
        (vendor.approvedAt = new Date()));
      vendor.rejectedReason = undefined;
    }

    if (status === "rejected") {
      ((vendor.verificationStatus = "rejected"),
        (vendor.isApproved = false),
        (vendor.rejectedReason = rejectedReason));
    }
    await vendor.save();

    return NextResponse.json(
      { message: "Vendor status updated", vendor },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: `vendor status update error ${error}` },
      { status: 500 },
    );
  }
}
