const About = () => {
  return (
    <section className="flex flex-col w-full mt-12 gap-4 text-white px-8 max-w-[850px]">
      <h1 className="text-2xl font-bold">
        Do you have a project in mind? Let's talk.
      </h1>
      <p className="text-xl">
        I can help you build your next dream product from ground up, or help you
        scale your existing product/project. Feel free to{" "}
        <a
          href="https://calendly.com/grantagulue/30min"
          className="text-[#22c55e] cursor-default"
        >
          schedule a quick call
        </a>{" "}
        with me or send me an email at{" "}
        <a
          href="mailto:hello@grant.dev"
          className="text-[#22c55e] cursor-default"
        >
          hello@grant.dev
        </a>{" "}
        if you'd like to learn more
      </p>
    </section>
  );
};

export default About;
