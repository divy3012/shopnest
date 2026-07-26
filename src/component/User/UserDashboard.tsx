import ShopPage from "@/app/shop/page";
import CategorySlider from "./CategorySlider";
import ProductCardPage from "./ProductCardPage";
import Slider from "./Slider";

function UserDashboard() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-900 font-sans flex-col">
      <Slider />
      <CategorySlider />
      <ProductCardPage />
      <ShopPage />
    </div>
  );
}

export default UserDashboard;
