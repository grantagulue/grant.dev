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
      <main className="mx-auto w-full max-w-300 px-4 sm:px-6 xl:px-0 [&_section]:px-0">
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
