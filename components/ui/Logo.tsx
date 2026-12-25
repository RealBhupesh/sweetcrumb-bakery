export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" className="h-11 w-11 flex-none" aria-hidden="true">
        <path d="M10 25h28l-4 17a3 3 0 0 1-3 2H17a3 3 0 0 1-3-2z" fill="#FFD95A" />
        <path d="M17 25l2 19M24 25v19M31 25l-2 19" stroke="#3B0D1E" strokeOpacity=".28" strokeWidth="2" />
        <path
          d="M8 26c-3-5 1-10 5-10 0-6 5-9 11-9s11 3 11 9c4 0 8 5 5 10-2 3-6 3-8 0-2 3-6 3-8 0-2 3-6 3-8 0-2 3-6 3-8 0z"
          fill="#F58CA6"
        />
        <path d="M17 17c3 2 9 2 13-1" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="24" cy="7" r="4.5" fill="#B80E3A" />
      </svg>
      <span className="font-display text-[1.45rem] leading-none">SweetCrumb</span>
    </span>
  );
}
