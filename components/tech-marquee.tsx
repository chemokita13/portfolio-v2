import type { Dictionary } from "@/lib/i18n/dictionaries";

type Skill = Dictionary["marquee"]["skills"][number];

type Props = {
  label: string;
  skills: readonly Skill[];
};

const skillIds = [
  "react",
  "next",
  "typescript",
  "nestjs",
  "kotlin",
  "docker",
  "postgresql",
  "aws",
  "git",
  "three",
  "tensorflow",
] as const;

function SkillMark({ name }: { name: (typeof skillIds)[number] }) {
  return (
    <svg className={`skill-mark skill-mark-${name}`} viewBox="0 0 40 40" focusable="false" aria-hidden="true">
      {name === "react" ? (
        <>
          <ellipse cx="20" cy="20" rx="17" ry="6.5" />
          <ellipse cx="20" cy="20" rx="17" ry="6.5" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="17" ry="6.5" transform="rotate(120 20 20)" />
          <circle cx="20" cy="20" r="2.6" />
        </>
      ) : null}
      {name === "next" ? <path d="M9 29V11l22 18V11M9 11l22 18" /> : null}
      {name === "typescript" ? (
        <>
          <path d="M7 7h26v26H7z" />
          <path d="M12 16h12M18 16v14m6-2c2 2 7 2 7-1 0-3-7-2-7-6 0-3 4-4 7-2" />
        </>
      ) : null}
      {name === "nestjs" ? (
        <>
          <path d="m20 4 14 8v16l-14 8L6 28V12z" />
          <path d="M14 26V15l12 11V15" />
        </>
      ) : null}
      {name === "kotlin" ? <path d="M9 8h22L9 31h22L20 20 9 31V8Z" /> : null}
      {name === "docker" ? (
        <>
          <path d="M7 21h23c2 0 3-1 4-3 2 4 0 8-4 10-5 3-12 3-17 1-4-1-6-4-6-8Z" />
          <path d="M11 16h4v4h-4zm5 0h4v4h-4zm5 0h4v4h-4zm-5-5h4v4h-4zm5 0h4v4h-4zM6 17c-2 0-3 2-3 4" />
        </>
      ) : null}
      {name === "postgresql" ? (
        <>
          <path d="M11 31c-2-2-3-7-2-12 1-7 5-11 11-11 7 0 11 5 10 12l-2 7c-1 3-4 4-6 2l-1-7c-1 4-2 8-5 9-2 1-4 1-5 0Z" />
          <path d="M17 15c2-2 5-2 7 0m-1 7c2 0 4-1 6-3m-17-2c-2 0-4-1-5-3" />
          <circle cx="20" cy="16" r="1" />
        </>
      ) : null}
      {name === "aws" ? (
        <>
          <path d="M8 13c4-5 13-7 20-3M10 19c4-3 9-3 13-1m-15 7c7 5 16 6 24 1" />
          <path d="m28 22 4 4-6 1" />
          <circle cx="12" cy="11" r="1" />
          <circle cx="20" cy="18" r="1" />
        </>
      ) : null}
      {name === "git" ? (
        <>
          <path d="M20 6v11m0 0-8 7m8-7 8 7" />
          <circle cx="20" cy="6" r="3" />
          <circle cx="12" cy="27" r="3" />
          <circle cx="28" cy="27" r="3" />
        </>
      ) : null}
      {name === "three" ? (
        <>
          <path d="m20 5 15 27H5L20 5Z" />
          <path d="M20 5v27M5 32l22-13M35 32 13 19" />
        </>
      ) : null}
      {name === "tensorflow" ? (
        <>
          <path d="M20 5 34 13v14l-14 8L6 27V13zM20 5v30M6 13l28 14M34 13 6 27" />
          <circle cx="20" cy="20" r="3" />
        </>
      ) : null}
    </svg>
  );
}

function SkillItems({ skills }: { skills: readonly Skill[] }) {
  return (
    <>
      {skills.map((skill, index) => (
        <li className="skill-marquee-item" key={skillIds[index]}>
          <SkillMark name={skillIds[index]} />
          <span>{skill}</span>
        </li>
      ))}
    </>
  );
}

export function TechMarquee({ label, skills }: Props) {
  return (
    <section className="skill-marquee" aria-label={label}>
      <div className="skill-marquee-track">
        <ul className="skill-marquee-list">
          <SkillItems skills={skills} />
        </ul>
        <ul className="skill-marquee-list" aria-hidden="true">
          <SkillItems skills={skills} />
        </ul>
      </div>
    </section>
  );
}
