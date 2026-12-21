import type { Dictionary } from "@/lib/i18n/dictionaries";

type Project = Dictionary["projects"]["personal"][number];

type Props = {
  project: Project;
};

export function ProjectPreview({ project }: Props) {
  return (
    <figure className={`project-preview project-preview-${project.id}`}>
      <div className={`project-art project-art-${project.id}`} aria-hidden="true">
        {project.id === "tetris" ? (
          <div className="tetris-board">
            <span className="tetris-block tetris-block-one" />
            <span className="tetris-block tetris-block-two" />
            <span className="tetris-block tetris-block-three" />
            <span className="tetris-block tetris-block-four" />
            <span className="tetris-block tetris-block-five" />
            <span className="tetris-block tetris-block-six" />
            <span className="tetris-block tetris-block-seven" />
          </div>
        ) : null}
        {project.id === "revolutTracker" ? (
          <div className="tracker-device">
            <span className="tracker-device-mark" />
            <span className="tracker-balance" />
            <span className="tracker-line tracker-line-wide" />
            <span className="tracker-line" />
            <span className="tracker-line tracker-line-short" />
            <span className="tracker-line tracker-line-wide" />
          </div>
        ) : null}
        {project.id === "minecraft" ? (
          <div className="minecraft-blocks">
            <span className="minecraft-block minecraft-block-back" />
            <span className="minecraft-block minecraft-block-left" />
            <span className="minecraft-block minecraft-block-right" />
          </div>
        ) : null}
        {project.id === "digitCnn" ? (
          <svg className="cnn-sketch" viewBox="0 0 360 180" focusable="false">
            {Array.from({ length: 25 }, (_, index) => {
              const column = index % 5;
              const row = Math.floor(index / 5);

              return (
                <rect
                  key={index}
                  x={26 + column * 23}
                  y={32 + row * 23}
                  width="18"
                  height="18"
                  rx="1"
                  className="cnn-grid-cell"
                />
              );
            })}
            <path
              className="cnn-digit-stroke"
              d="M 45 51 C 58 42 86 41 96 50 C 108 61 100 76 81 82 C 101 84 108 98 99 112 C 91 127 61 128 46 117"
            />
            <path className="cnn-flow-line" d="M 157 90 H 198 M 192 84 L 198 90 L 192 96" />
            <rect x="226" y="46" width="108" height="11" rx="5.5" className="cnn-probability-track" />
            <rect x="226" y="46" width="82" height="11" rx="5.5" className="cnn-probability-fill" />
            <rect x="226" y="83" width="108" height="11" rx="5.5" className="cnn-probability-track" />
            <rect x="226" y="83" width="54" height="11" rx="5.5" className="cnn-probability-fill cnn-probability-secondary" />
            <rect x="226" y="120" width="108" height="11" rx="5.5" className="cnn-probability-track" />
            <rect x="226" y="120" width="25" height="11" rx="5.5" className="cnn-probability-fill cnn-probability-tertiary" />
          </svg>
        ) : null}
      </div>
      <figcaption className="project-preview-label">{project.category}</figcaption>
    </figure>
  );
}
