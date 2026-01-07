import Features from "./components/features";
import Hero from "./components/hero";
import Nav from "./components/nav";
import Section from "./components/section";
import Download from "./components/download";
import FAQs from "./components/FAQs";
import Update from "./components/update";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="">
      <Nav />
      <Hero />
      {/* <Section /> */}
      <Features />
      <Download />
      <FAQs />
      <Update />
      <Footer />
    </div>
  );
}
