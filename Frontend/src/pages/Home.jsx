import Slider from "../components/Slider";
import FeaturedProducts from "../components/FeaturedProducts";
import OffersSection from "../components/OffersSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="w-full">
      <Slider />
      <FeaturedProducts />
      <OffersSection />
      <Footer/>
    </div>
  );
}
