import Link from "next/link";

const Navbar = () => {
  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full">
        <nav className="bg-[#22c55e] text-white py-1.5 flex items-center justify-center">
          {" "}
          <span>Open to work</span>{" "}
        </nav>
        <div className="mx-auto flex w-full max-w-300 items-center justify-between bg-[#0b0f14] px-4 py-4 text-2xl text-white sm:px-6 sm:py-6 sm:text-3xl xl:px-0">
          <Link
            href="/"
            className="text-[#4dc5da] font-semibold cursor-default"
          >
            {"<Grant/>"}
          </Link>
          <a
            href="mailto:grantagulue@gmail.com"
            className="rounded-md border border-[#4dc5da] px-3 py-2 text-base font-medium text-[#4dc5da] transition-colors cursor-default sm:px-4 sm:text-xl"
          >
            Say Hi 👋
          </a>
        </div>
      </header>
    </>
  );
};

export default Navbar;
