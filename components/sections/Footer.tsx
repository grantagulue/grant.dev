const Footer = () => {
  const socials = [
    { name: "Instagram", url: "http://instagram.com/grantgram__" },
    {
      name: "GitHub",
      url: "http://github.com/grantagulue",
    },
    {
      name: "LinkedIn",
      url: "http://linkedin.com/grant-agulue",
    },
    {
      name: "Twitter",
      url: "http://x.com/granttxiv",
    },
  ];
  return (
    <footer className="mx-auto mt-15 flex w-full max-w-287.5 flex-col items-center justify-center gap-4 border-t border-[#7b7b7b] px-8 pb-3 text-white xl:px-0">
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
