import { FaCode, FaGit, FaGithub } from "react-icons/fa";
import {
  FaDocker,
  FaGolang,
  FaLinux,
  FaNodeJs,
  FaPython,
  FaReact,
  FaRust,
} from "react-icons/fa6";
import {
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiExpress,
} from "react-icons/si";

const Tools = () => {
  const tools = [
    { name: "React", icon: <FaReact /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "Python", icon: <FaPython /> },
    { name: "Rust", icon: <FaRust /> },
    { name: "Go", icon: <FaGolang /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "Git", icon: <FaGit /> },
    { name: "GitHub", icon: <FaGithub /> },
    { name: "Linux", icon: <FaLinux /> },
  ];
  return (
    <section className="flex flex-col w-full mt-12 gap-4 text-white px-8">
      <h2 className="text-3xl font-bold">My Tools</h2>
      <div className="flex flex-col gap-4 ">
        <p className="text-xl max-w-175">
          My main stacks includes Typescript, Javascript, Python, Rust and Go.
          I've compiled a list of the relevant languages and tools I've either
          used in the past or continue to use, which you can find below.
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {tools.map((tool, index) => (
            <div key={index} className="flex flex-row gap-2 items-center">
              <div className="text-xl">{tool.icon}</div>
              <h3 className="text-base text-[#d6d5d5] hover:text-[#a8a8a8] cursor-default transition-colors duration-500">
                {tool.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
