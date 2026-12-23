import { GithubIcon } from "@/components/ui/BrandIcons";

function CppLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 3 57 17.5v29L32 61 7 46.5v-29L32 3Z"
        fill="#00599C"
      />
      <path
        d="M32 3 57 17.5v29L32 32V3Z"
        fill="#004482"
        opacity="0.5"
      />
      <path
        d="M57 46.5 32 61 7 46.5l25-14.5 25 14.5Z"
        fill="#659AD2"
        opacity="0.35"
      />
      <path
        d="M39.5 38.2A11 11 0 1 1 39.5 25.8l-5.2 3a5.2 5.2 0 1 0 0 6.4l5.2 3Z"
        fill="#FFFFFF"
      />
      <path
        d="M44 28.5h2v2.5h2.5v2H46v2.5h-2V33h-2.5v-2H44v-2.5Zm8.5 0h2v2.5H57v2h-2.5v2.5h-2V33H50v-2h2.5v-2.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function CLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 3 57 17.5v29L32 61 7 46.5v-29L32 3Z"
        fill="#3949AB"
      />
      <path
        d="M32 3 57 17.5v29L32 32V3Z"
        fill="#283593"
        opacity="0.65"
      />
      <path
        d="M57 46.5 32 61 7 46.5l25-14.5 25 14.5Z"
        fill="#7986CB"
        opacity="0.38"
      />
      <path
        d="M44.5 40.2A15 15 0 1 1 44.5 23.8l-7.2 4.2a6.8 6.8 0 1 0 0 8l7.2 4.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function PythonLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M31.8 6c-13.2 0-12.4 5.7-12.4 5.7v5.9h12.7v1.8H14.4S6 18.4 6 31.7s7.3 12.8 7.3 12.8h4.4v-6.2s-.2-7.3 7.2-7.3h12.4s7 .1 7-6.8V12.8S45.4 6 31.8 6Zm-6.9 4.1a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6Z"
        fill="#3776AB"
      />
      <path
        d="M32.2 58c13.2 0 12.4-5.7 12.4-5.7v-5.9H31.9v-1.8h17.7S58 45.6 58 32.3s-7.3-12.8-7.3-12.8h-4.4v6.2s.2 7.3-7.2 7.3H26.7s-7-.1-7 6.8v11.4S18.6 58 32.2 58Zm6.9-4.1a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function ReactLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="5.5" fill="#61DAFB" />
      <g fill="none" stroke="#61DAFB" strokeWidth="3">
        <ellipse cx="32" cy="32" rx="25" ry="9.8" />
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="9.8"
          transform="rotate(60 32 32)"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="9.8"
          transform="rotate(120 32 32)"
        />
      </g>
    </svg>
  );
}

function HtmlLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M9 6h46l-4.2 46.8L32 58l-18.8-5.2L9 6Z" fill="#E34F26" />
      <path d="M32 10.2h18.7L47.1 50 32 54.1V10.2Z" fill="#EF652A" />
      <path
        d="M32 27.6H22.8l-.6-6.9H32v-6.7H14.8l1.8 20.3H32v-6.7Zm0 17.5-7.4-2-.5-5.3h-6.8l.9 10.4L32 52v-6.9Z"
        fill="#EBEBEB"
      />
      <path
        d="M32 27.6v6.7h8.2l-.8 8.8-7.4 2V52l13.8-3.8 1.9-20.6H32Zm0-13.6v6.7h16.6l.6-6.7H32Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function CssLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M9 6h46l-4.2 46.8L32 58l-18.8-5.2L9 6Z" fill="#1572B6" />
      <path d="M32 10.2h18.7L47.1 50 32 54.1V10.2Z" fill="#33A9DC" />
      <path
        d="M32 27.6H16.5l.6 6.7H32v-6.7Zm0-13.6H15.1l.6 6.7H32V14Zm0 31.1-7.4-2-.5-5.3h-6.8l.9 10.4L32 52v-6.9Z"
        fill="#EBEBEB"
      />
      <path
        d="M40.3 34.3 39.5 43l-7.5 2V52l13.8-3.8 1.8-20.6.6-6.9.6-6.7H32v6.7h10l-.6 6.9H32v6.7h8.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function JavaScriptLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="10" fill="#F7DF1E" />
      <text
        x="34"
        y="48"
        fill="#141414"
        fontSize="27"
        fontWeight="800"
        fontFamily="var(--font-display), ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-1.5"
        textAnchor="middle"
      >
        JS
      </text>
    </svg>
  );
}

function NodeJsLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 4 56 17.8v28.4L32 60 8 46.2V17.8L32 4Z"
        fill="#5FA04E"
      />
      <path
        d="M32 9.5 51.2 20.6v22.8L32 54.5 12.8 43.4V20.6L32 9.5Z"
        fill="#3F6E33"
        opacity="0.32"
      />
      <text
        x="32"
        y="38.5"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="800"
        fontFamily="var(--font-display), ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.5"
        textAnchor="middle"
      >
        JS
      </text>
    </svg>
  );
}

function ExpressLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect
        x="4"
        y="10"
        width="56"
        height="44"
        rx="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        opacity="0.32"
      />
      <text
        x="32"
        y="40"
        fill="currentColor"
        fontSize="24"
        fontWeight="600"
        fontFamily="var(--font-display), ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-1.5"
        textAnchor="middle"
      >
        ex
      </text>
    </svg>
  );
}

function GitLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect
        x="11"
        y="11"
        width="42"
        height="42"
        rx="6"
        transform="rotate(45 32 32)"
        fill="#F05032"
      />
      <path
        d="M25.5 17.5 32 24m0 0v16m0-16 8 8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="24" r="4" fill="#FFFFFF" />
      <circle cx="32" cy="40" r="4" fill="#FFFFFF" />
      <circle cx="40" cy="32" r="4" fill="#FFFFFF" />
    </svg>
  );
}

function MySqlLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect
        x="4"
        y="6"
        width="56"
        height="52"
        rx="12"
        fill="#00758F"
        opacity="0.16"
      />
      <path
        d="M14 40c6-12 16-20 28-19 4 .3 7.5 2 9 4.5-3.5-.8-6.8-.2-9.5 1.8 2.8 1 4.6 3 5.2 5.4-4-2-8.2-2.2-12.2-.8-4.4 1.5-8.2 5-10.7 9.6-3.2 0-6.8-.5-9.8-1.5Z"
        fill="#00758F"
      />
      <circle cx="41.5" cy="24.2" r="1.5" fill="#FFFFFF" />
      <text
        x="32"
        y="50.5"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="var(--font-mono), ui-monospace, monospace"
        textAnchor="middle"
      >
        <tspan fill="#38BDF8">My</tspan>
        <tspan fill="#F29111">SQL</tspan>
      </text>
    </svg>
  );
}

function MongoDbLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 5C25.5 14 17 22.8 17 36.2c0 10.6 7.4 17.5 13.6 20.1L32 59l1.4-2.7C39.6 53.7 47 46.8 47 36.2 47 22.8 38.5 14 32 5Z"
        fill="#47A248"
      />
      <path
        d="M32 5v54l1.4-2.7C39.6 53.7 47 46.8 47 36.2 47 22.8 38.5 14 32 5Z"
        fill="#4FAA41"
        opacity="0.7"
      />
      <path d="M31.2 16h1.6v39h-1.6V16Z" fill="#E8F5E9" opacity="0.85" />
    </svg>
  );
}

function RestApiLogo({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect
        x="4"
        y="6"
        width="56"
        height="52"
        rx="12"
        fill="#22D3EE"
        opacity="0.12"
      />
      <path
        d="M21 20h-4a3 3 0 0 0-3 3v5a4 4 0 0 1-3 4 4 4 0 0 1 3 4v5a3 3 0 0 0 3 3h4"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M43 20h4a3 3 0 0 1 3 3v5a4 4 0 0 0 3 4 4 4 0 0 0-3 4v5a3 3 0 0 1-3 3h-4"
        fill="none"
        stroke="#3B82F6"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="32" r="2.8" fill="#22D3EE" />
      <circle cx="32" cy="32" r="2.8" fill="#60A5FA" />
      <circle cx="40" cy="32" r="2.8" fill="#A855F7" />
      <path
        d="M26.8 32h2.4m5.6 0h2.4"
        stroke="#E2E8F0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const logoMap = {
  cpp: CppLogo,
  c: CLogo,
  python: PythonLogo,
  react: ReactLogo,
  html: HtmlLogo,
  css: CssLogo,
  javascript: JavaScriptLogo,
  nodejs: NodeJsLogo,
  express: ExpressLogo,
  git: GitLogo,
  github: GithubIcon,
  mysql: MySqlLogo,
  mongodb: MongoDbLogo,
  restapi: RestApiLogo,
};

export function SkillLogo({ id, className = "w-10 h-10" }) {
  const Component = logoMap[id] || RestApiLogo;
  return <Component className={className} />;
}
