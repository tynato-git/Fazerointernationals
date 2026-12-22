import { Link } from "@tanstack/react-router";

const brandFont = 'Inter, "Segoe UI", Arial, sans-serif';
const logoSrc = "/images/fazero-logo-symbol.png";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="Fazero International home"
      className="group inline-flex shrink-0 items-center gap-2.5"
      style={{ fontFamily: brandFont }}
    >
      <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-[4px] bg-white shadow-[0_1px_5px_rgba(15,23,42,0.10)] ring-1 ring-black/5">
        <img
          src={logoSrc}
          alt=""
          aria-hidden="true"
          width={40}
          height={30}
          loading="eager"
          decoding="async"
          className="block h-[30px] w-[38px] object-contain object-center"
        />
      </span>

      <span className="leading-none">
        <strong
          className={`block text-[13px] font-bold uppercase tracking-[0.1em] ${
            light ? "text-white" : "text-[#1B2D38]"
          }`}
        >
          Fazero
        </strong>
        <span
          className={`mt-1 block text-[8px] font-semibold uppercase tracking-[0.2em] ${
            light ? "text-white/55" : "text-[#60716F]"
          }`}
        >
          International
        </span>
      </span>
    </Link>
  );
}
