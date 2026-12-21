import ProjectCard, { projects } from "../ui/ProjectCard";

const Projects = () => {
  return (
    <section className="mt-15 flex w-full flex-col gap-6 text-white px-8">
      <h2 className="text-3xl font-bold">My Projects</h2>
      <div className="flex flex-wrap text-xl max-w-200">
        <p>
          Here are some of the projects I&apos;ve worked on, showcasing my skills and
          experience in various technologies.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
