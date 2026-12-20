import { profile } from "@/lib/config";

export function Brand() {
  return (
    <a
      className="brand inline-flex items-center"
      href="#home"
      aria-label={profile.brand + " — на главную"}
    >
      <svg viewBox="0 0 48 36" aria-hidden="true">
        <defs>
          <linearGradient id="a" x2="0" y2="1">
            <stop stopColor="#58616d" />
            <stop offset=".26" stopColor="#cfd4dc" />
            <stop offset=".5" stopColor="#49515e" />
            <stop offset="1" stopColor="#191c22" />
          </linearGradient>
          <linearGradient id="b" x2=".3" y2="1">
            <stop stopColor="#20232a" />
            <stop offset=".55" stopColor="#666d78" />
            <stop offset="1" stopColor="#d5d9df" />
          </linearGradient>
          <linearGradient id="c" x2=".2" y2="1">
            <stop stopColor="#a5acb6" />
            <stop offset="1" stopColor="#191c22" />
          </linearGradient>
          <linearGradient id="d" x2="0" y2="1">
            <stop stopColor="#6a7482" />
            <stop offset=".19" stopColor="#dadee4" />
            <stop offset=".42" stopColor="#4c5561" />
            <stop offset="1" stopColor="#20232a" />
          </linearGradient>
        </defs>
        <path fill="url(#a)" d="M0 3h9l9 30H9z" />
        <path fill="url(#b)" d="M9 33 19.5 6h9L18 33z" />
        <path fill="url(#c)" d="M19.5 6h9L39 33h-9z" />
        <path fill="url(#d)" d="M30 33 39 3h9l-9 30z" />
      </svg>
      {profile.brand}
    </a>
  );
}
