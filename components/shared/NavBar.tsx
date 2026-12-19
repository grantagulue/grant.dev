const NavBar = () => {
  return (
    <>
      <nav className="bg-[#22c55e] text-white py-2 px-6 flex items-center justify-between">
        {" "}
        <span>Open to work</span>{" "}
      </nav>
      <div className="bg-[#0b0f14] text-white py-8 px-6 flex items-center justify-between">
        <a href="/" className="text-[#4dc5da] font-semibold">
          {"<Grant/>"}
        </a>
        <a
          href="mailto:grantagulue@gmail.com"
          className=" text-[#4dc5da] py-2 px-4 border-[#4dc5da] rounded-md transition-colors"
        >
          Say Hi
        </a>
      </div>
    </>
  );
};

export default NavBar;
