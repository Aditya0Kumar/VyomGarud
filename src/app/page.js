import Layout from "./components/Layout";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <Layout>
      <Navbar />
      <div id="top"></div>
      <Hero />
      <About />
      <Products />
      <Highlights />
      <Contact />
      <Footer />
    </Layout>
  );
}
