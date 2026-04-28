import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 group ${className}`} aria-label="Munchies Kebab home">
      {/* Flame SVG */}
      <svg
        width="28"
        height="32"
        viewBox="0 0 28 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 group-hover:scale-110 transition-transform duration-200"
      >
        <path
          d="M14 0C14 0 16.5 5.5 13.5 9C10.5 12.5 8 10 8 10C8 10 7 14 10 16.5C10 16.5 9 13.5 11.5 12.5C11.5 12.5 10.5 18 14 20C14 20 12 17 13.5 14.5C13.5 14.5 15 18 14.5 21C14.5 21 18 19.5 18.5 15C18.5 15 20 18 18.5 21C18.5 21 23 18.5 22 13C22 13 24 15.5 23.5 19.5C23.5 19.5 26 16.5 25 11C24 5.5 20 3 20 3C20 3 21 7.5 18.5 9.5C16 11.5 14 0 14 0Z"
          fill="#e8521a"
        />
        <path
          d="M14 22C10.5 22 7.5 24.5 7.5 28C7.5 30.5 9 32 14 32C19 32 20.5 30.5 20.5 28C20.5 24.5 17.5 22 14 22Z"
          fill="#e8521a"
          opacity="0.7"
        />
        <path
          d="M11 26.5C11 26.5 12 24.5 14 24C16 23.5 17 25 17 26.5C17 28 16 29 14 29C12 29 11 28 11 26.5Z"
          fill="#f5a623"
          opacity="0.8"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className="font-display font-black tracking-widest text-accent group-hover:text-accent/90 transition-colors"
          style={{ fontSize: "1.1rem", letterSpacing: "0.18em" }}
        >
          MUNCHIES
        </span>
        <span
          className="font-display font-semibold text-accent/70 group-hover:text-accent/60 transition-colors"
          style={{ fontSize: "0.55rem", letterSpacing: "0.35em" }}
        >
          KEBAB
        </span>
      </div>
    </Link>
  );
}
