import About from "@/components/sections/About";
import Experiences from "@/components/sections/Experiences";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Tools from "@/components/sections/Tools";
import Navbar from "@/components/shared/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl">
        <Hero />
        <Tools />
        <Projects />
        <Experiences />
        <About />
      </main>
      <Footer />
    </>
  );
};

export default Home;
