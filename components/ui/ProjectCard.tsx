import Image from "next/image";

export type Project = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export const projects: Project[] = [
  {
    title: "Movie TMDB",
    description:
      "A platform that allows users to stream movies and TV shows for free",
    image: "/projects/movie.png",
    href: "https://movie-tmdb-wheat.vercel.app/",
  },
  {
    title: "Sounds",
    description:
      "Designed to sync with users' actual Spotify data in real-time",
    image: "/projects/spotify.png",
    href: "https://sounds.vercel.app/",
  },
];

export default function ProjectCard({
  title,
  description,
  image,
  href,
}: Project) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block w-full min-w-0 outline-none md:even:mt-20"
    >
      <div
        className="relative aspect-16/10 overflow-hidden bg-white p-1
                   shadow-[14px_14px_0_#4fc3d9]"
      >
        <div className="relative h-full w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1280px) 608px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />

          <div
            className="absolute inset-0 flex translate-y-full items-center justify-center
                       bg-black/60 transition-transform duration-600 ease-out
                       group-hover:translate-y-0 group-focus-visible:translate-y-0"
          >
            <span
              className="border border-white px-3 py-2 text-lg font-medium text-white
                         transition-colors duration-200
                         bg-black"
            >
              Visit Site
            </span>
          </div>
        </div>
      </div>

      <h3 className="mt-8 text-2xl font-medium md:text-2xl">{title}</h3>
      <p className="mt-2 max-w-[24em] text-base text-slate-400 md:text-xl">
        {description}
      </p>
    </a>
  );
}
