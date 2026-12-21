import Link from "next/link";

const Navbar = () => {
  return (
    <>
      <main className="fixed top-0 left-0 w-full z-50">
        <nav className="bg-[#22c55e] text-white py-1.5 flex items-center justify-center">
          {" "}
          <span>Open to work</span>{" "}
        </nav>
        <div className="mx-auto flex items-center justify-between bg-[#0b0f14] px-46! py-6 text-3xl text-white xl:px-0">
          <Link href="/" className="text-[#4dc5da] font-semibold cursor-default">
            {"<Grant/>"}
          </Link>
          <a
            href="mailto:grantagulue@gmail.com"
            className=" text-[#4dc5da] text-xl py-2 px-4 font-medium border-[#4dc5da] border rounded-md transition-colors cursor-default"
          >
            Say Hi 👋
          </a>
        </div>
      </main>
    </>
  );
};

export default Navbar;
