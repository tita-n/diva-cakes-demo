import Hero from "@/components/home/Hero";
import Occasions from "@/components/home/Occasions";
import BestSellers from "@/components/home/BestSellers";
import BakedToOrder from "@/components/home/BakedToOrder";
import Flavours from "@/components/home/Flavours";
import HowItWorks from "@/components/home/HowItWorks";
import MoreThanCake from "@/components/home/MoreThanCake";
import AboutTeaser from "@/components/home/AboutTeaser";
import CtaBand from "@/components/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Occasions />
      <BestSellers />
      <BakedToOrder />
      <Flavours />
      <HowItWorks />
      <MoreThanCake />
      <AboutTeaser />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <CtaBand
            title="Let's bake something special for you"
            text="Send us your cake idea, date and delivery area. We will reply with price and timing."
          />
        </div>
      </section>
    </>
  );
}
