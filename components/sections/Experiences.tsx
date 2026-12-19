const Experiences = () => {
  const experiences = [
    {
      title: "Software Engineer",
      company: "Tech Company",
      description:
        "Worked on developing web applications using React and Node.js.",
      date: "Jan 2020 - Present",
    },
    {
      title: "Frontend Developer",
      company: "Startup Inc.",
      description:
        "Built responsive user interfaces and collaborated with designers.",
      date: "Jun 2018 - Dec 2019",
    },
  ];
  return (
    <>
      <h2 className="text-3xl font-bold text-white mt-12 mb-6 px-6">Experiences</h2>
      <section className="flex px-6 w-full gap-4">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="border border-[#4b5c] py-4 px-3 w-fit bg-white"
          >
            <h3 className="text-xl font-semibold">{exp.title}</h3>
            <p className="text-lg text-blue-400">{exp.company}</p>
            <p>{exp.description}</p>
            <p>{exp.date}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default Experiences;
