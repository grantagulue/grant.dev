import Image from "next/image";

const Hero = () => {
  return (
    <>
      <section className="mt-45 px-6 text-white">
        {" "}
        <div className="flex flex-col items-center justify-between gap-8 bg-[#0b0f14] text-white md:flex-row">
          <div>
            <h1 className="mb-4 font-mono text-4xl font-bold sm:text-5xl">
              {" "}
              Hi, I&apos;m <span className="text-[#4dc5da]">Grant</span> 👋{" "}
            </h1>
            <p className="text-xl">I&apos;m a software engineer based in Nigeria.</p>
          </div>
          <div className="shrink-0">
            <Image
              src="/avatar.jpg"
              alt="Grant"
              width={220}
              height={220}
              className="h-auto w-44 rounded-full object-cover sm:w-52"
            />
          </div>
        </div>
        <div className="text-xl flex flex-col gap-2 mt-8 text-center justify-center">
          <p className="text-3xl font-semibold mt-4">
            Over <span className="text-[#4dc5da]">the years</span>
          </p>{" "}
          <p>
            I&apos;ve frequently engaged in experimentation and bringing to life my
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
