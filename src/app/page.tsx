import { auth } from "@/auth";
import AdminDashboard from "@/component/Admin/AdminDashboard";
import EditRole from "@/component/EditRole";
import Footer from "@/component/Footer";
import Navbar from "@/component/Navbar";
import UserDashboard from "@/component/User/UserDashboard";
import EditVendorDetails from "@/component/Vendor/EditVendorDetails";
import VendorPage from "@/component/Vendor/VendorPage";
import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import { redirect } from "next/navigation";

export default async function Home() {
  await connectDb();
  const session = await auth();
  const user = await User.findById(session?.user?.id);
  if (!user) {
    redirect("/login");
  }
  const inComplete =
    !user.role || !user.phone || (!user.phone && user.role === "user");
  if (inComplete) {
    return <EditRole />;
  }
  if (user.role === "vendor") {
    const inCoMDetails = !user.shopName || !user.shopAddress || !user.gstNumber;
    if (inCoMDetails) {
      return <EditVendorDetails />;
    }
  }

  const plainUser = JSON.parse(JSON.stringify(user));
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-900 font-sans flex-col">
      <Navbar user={plainUser} />
      {user.role === "user" ? (
        <UserDashboard />
      ) : user.role === "vendor" ? (
        <VendorPage user={plainUser} />
      ) : (
        <AdminDashboard />
      )}
      <Footer user={plainUser} />
    </div>
  );
}
