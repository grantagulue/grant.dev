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

const Tools = () => {
  const tools = [
    { name: "React", icon: <FaReact /> },
    { name: "Next.js", icon: <FaCode /> },
    { name: "Tailwind CSS", icon: <FaCode /> },
    { name: "TypeScript", icon: <FaCode /> },
    { name: "JavaScript", icon: <FaCode /> },
    { name: "Python", icon: <FaPython /> },
    { name: "Rust", icon: <FaRust /> },
    { name: "Go", icon: <FaGolang /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express.js", icon: <FaCode /> },
    { name: "MongoDB", icon: <FaCode /> },
    { name: "PostgreSQL", icon: <FaCode /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "Git", icon: <FaGit /> },
    { name: "GitHub", icon: <FaGithub /> },
    { name: "Linux", icon: <FaLinux /> },
    { name: "VS Code", icon: <FaCode /> },
  ];
  return (
    <section className="flex flex-col px-6 w-full mt-12 gap-4 text-white">
      <h2 className="text-3xl font-bold">My Tools</h2>
      <div className="flex flex-wrap gap-4 ">
        <p className="text-xl">
          My main stacks includes Typescript, Javascript, Python, Rust and Go.
          I've compiled a list of the relevant languages and tools I've either
          used in the past or continue to use, which you can find below.
        </p>
        {tools.map((tool, index) => (
          <div key={index} className="flex flex-row gap-2 items-center">
            <div className="text-xl">{tool.icon}</div>
            <h3 className="text-base text-white">{tool.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tools;
