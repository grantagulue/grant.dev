const Experiences = () => {
  const experiences = [
    {
      title: "Software Engineer/QA Engineer",
      company: "Greensol",
      description: `Replaced inconsistent legacy markup with a unified, reusable component structure by rebuilding core client-facing UI components in React, TypeScript, and SCSS.
• Delivered and maintained new features for multiple clients on a recurring release cycle, improving user experience by following agile sprints alongside design and backend teams.`,
    },
    {
      title: "Frontend Developer",
      company: "Intermen",
      description:
        `Built responsive user interfaces and collaborated with designers.
        • Implemented new features and optimized existing ones for performance and usability.
        • Worked closely with backend developers to integrate APIs and ensure seamless data flow.`,
    },
  ];
  return (
    <>
      <h2 className="text-3xl font-bold text-white mt-12 mb-6 px-6">
        Experiences
      </h2>
      <section className="flex px-6 w-full gap-4">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="border-8 border-[#4dc5da] py-4 px-3 w-fit h-fit bg-white"
          >
            <h3 className="text-lg">{exp.title}</h3>
            <p className="text-xl text-[#4dc5da] font-medium">{exp.company}</p>
            <p className="text-base text-[#808080] mt-2">
              {exp.description}
            </p>
          </div>
        ))}
      </section>
    </>
  );
};

export default Experiences;
