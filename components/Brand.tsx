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
            <stop stopColor="#efc7ff" />
            <stop offset=".45" stopColor="#ba78ff" />
            <stop offset="1" stopColor="#5a16cc" />
          </linearGradient>
          <linearGradient id="b" x2=".3" y2="1">
            <stop stopColor="#5212a9" />
            <stop offset=".55" stopColor="#995aff" />
            <stop offset="1" stopColor="#cebaff" />
          </linearGradient>
          <linearGradient id="c" x2=".2" y2="1">
            <stop stopColor="#ad99ff" />
            <stop offset="1" stopColor="#2c1bbf" />
          </linearGradient>
          <linearGradient id="d" x2="0" y2="1">
            <stop stopColor="#8ffbff" />
            <stop offset=".45" stopColor="#38baff" />
            <stop offset="1" stopColor="#7960ff" />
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
