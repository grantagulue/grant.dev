import Image from "next/image";

const Hero = () => {
  return (
    <>
      <section className="mt-45 text-white px-6">
        {" "}
        <main className="flex justify-between bg-[#0b0f14] text-white">
          <div>
            <h1 className="text-5xl font-bold mb-4">
              {" "}
              Hi, I'm <span className="text-[#4dc5da]">Grant</span>{" "}
            </h1>
            <p className="text-xl">I'm a software engineer based in Nigeria.</p>
          </div>
          <div>
            <Image
              src="/path/to/your/image.jpg"
              alt="Grant"
              width={120}
              height={120}
            />
          </div>
        </main>
        <div className="text-xl flex flex-col gap-2 mt-8 text-center justify-center">
          <p className="text-3xl font-semibold mt-4">
            Over <span className="text-[#4dc5da]">the years</span>
          </p>{" "}
          <p>
            I've frequently engaged in experimentation and bringing to life my
            random imaginations. Regrettably, many of these endeavors remain
            concealed within my private GitHub, with some ultimately evolving
            into unsuccessful projects.
          </p>
        </div>
      </section>
    </>
  );
};

export default Hero;
