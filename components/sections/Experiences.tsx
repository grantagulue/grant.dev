const Experiences = () => {
  const experiences = [
    {
      title: "Software Engineer",
      company: "Tech Company",
      description:
        "Worked on developing web applications using React and Node.js.",
      date: "Jan 2020 - Present",
    },
  ];
  return (
    <>
      <section>
        <h2>Experiences</h2>
        {experiences.map((exp, index) => (
          <div key={index}>
            <h3>{exp.title}</h3> - <p>{exp.company}</p>
            <p>{exp.description}</p>
            <p>{exp.date}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default Experiences;
