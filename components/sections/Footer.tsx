const Footer = () => {
  const socials = [
    { name: "Instagram", url: "" },
    {
      name: "GitHub",
      url: "",
    },
    {
      name: "LinkedIn",
      url: "",
    },
    {
      name: "Twitter",
      url: "",
    },
  ];
  return (
    <footer className="flex flex-col border-t justify-center items-center border-[#7b7b7b] px-6 w-full mt-15 gap-4 text-white pb-3">
      <div className="flex flex-wrap gap-4 py-6 font-semibold">
        {socials.map((social, index) => (
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d6d5d5] hover:text-[#a8a8a8] cursor-default transition-colors duration-500"
          >
            {social.name}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
