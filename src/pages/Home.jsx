/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 15:50:07
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import Header from "../components/Header";
import MiniNav from "../components/MiniNav";
import Sidebar from "../components/Sidebar";
import ProductGrid from "../components/ProductGrid";
import CartBox from "../components/CartBox";
import ScrollToTopButton from "../components/Extras/ScrollToTopButton";
import Timeline from "../components/Extras/Timeline";
import Testimonials from "../components/Extras/Testimonials";
import BlogSection from "../components/Extras/BlogSection";
import FunFacts from "../components/Extras/FunFacts";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <MiniNav />
      <div className="container mx-auto flex gap-4 mt-4 px-4">
        <Sidebar />
        <main className="flex-1">
          <ProductGrid />
          <Timeline />
          <Testimonials />
          <BlogSection />
          <FunFacts />
        </main>
        <CartBox />
      </div>
      <ScrollToTopButton />
      <Footer />
    </>
  );
}


