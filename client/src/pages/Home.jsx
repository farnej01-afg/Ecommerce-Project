import { useState } from "react";
import PageTransition from "../components/ui/slider";
import CategoryScroll from "@/components/layout/categoryScroll";
import { useEffect } from "react";
import BannerSlider from "@/components/common/bannerSlider";
import ShopByColorSections from "@/components/layout/shopByColor";

const Home = () => {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  });

  return (
    <>
      {/* intro animation */}
      {showIntro && (
        <PageTransition
          words={["Welcome"]}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* banner slider section */}
      <section className=" w-full min-h-fit overflow-hidden bg-black text-white py-8 px-4 md:px-8">
        <BannerSlider />
      </section>

      {/* shop by category section */}
      <section className="bg-zinc-900 pt-16">
        <CategoryScroll />
      </section>

      {/* shop by color section */}
      <section className="bg-zinc-800 ">
        <ShopByColorSections />
      </section>
    </>
  );
};

export default Home;
