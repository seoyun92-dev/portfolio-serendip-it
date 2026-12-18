export default function SerendipItLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="24"
        height="24"
        viewBox="2 0 26 24"
        fill="none"
        aria-hidden="true"
      >
        <polyline
          points="4,18 13,7 24,14"
          stroke="#61577F"
          strokeWidth="1.6"
        />
        <circle cx="4" cy="18" r="2.5" fill="#61577F" />
        <circle cx="13" cy="7" r="2.5" fill="#61577F" />
        <circle cx="24" cy="14" r="3.5" fill="#6A49B8" />
      </svg>
      <span className="font-heading text-xl text-[#2B2440]">
        Serendip<span className="text-[#6A49B8]">.</span>IT
      </span>
    </span>
  );
}
