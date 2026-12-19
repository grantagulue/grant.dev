

const Tools = () => {

  const tools = [{ name: "React", icon: }, { name: "Next.js", icon: }, { name: "Tailwind CSS", icon: }, { name: "TypeScript", icon: }, { name: "JavaScript", icon: }, { name: "Python", icon: }, { name: "Rust", icon: }, { name: "Go", icon: }, { name: "Node.js", icon: }, { name: "Express.js", icon: }, { name: "MongoDB", icon: }, { name: "PostgreSQL", icon: }, { name: "Docker", icon: }, { name: "Git", icon: }, { name: "GitHub", icon: }, { name: "Linux", icon: }, { name: "VS Code", icon: }];
  return (
    <section className="flex flex-col px-6 w-full mt-12 gap-4">
      <h2 className="text-3xl font-bold text-white">My Tools</h2>
      <div className="flex flex-wrap justify-center gap-4">
        <p>
          My main stacks includes Typescript, Javascript, Python, Rust and Go.
          I've compiled a list of the relevant languages and tools I've either
          used in the past or continue to use, which you can find below.
        </p>


      </div>
    </section>
  );
};

export default Tools;
