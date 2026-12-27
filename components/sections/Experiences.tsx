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
      description: `Built responsive user interfaces and collaborated with designers.
        • Implemented new features and optimized existing ones for performance and usability.
        • Worked closely with backend developers to integrate APIs and ensure seamless data flow.`,
    },
  ];
  return (
    <section className="flex w-full flex-col gap-4 px-8">
      <h2 className="mb-6 mt-12 text-3xl font-bold text-white">Experiences</h2>
      <section className="flex w-full flex-col gap-4 md:flex-row">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="h-fit w-full border-8 border-[#4dc5da] bg-white px-3 py-4 md:w-1/2"
          >
            <h3 className="text-lg text-black">{exp.title}</h3>
            <p className="text-xl text-[#4dc5da] font-medium">{exp.company}</p>
            <p className="text-base text-[#808080] mt-2">{exp.description}</p>
          </div>
        ))}
      </section>
    </section>
  );
};

export default Experiences;
