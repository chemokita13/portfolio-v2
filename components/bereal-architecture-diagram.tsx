import type { Dictionary } from "@/lib/i18n/dictionaries";

type Diagram = Dictionary["projects"]["openSource"]["diagram"];

type Props = {
  diagram: Diagram;
};

export function BeRealArchitectureDiagram({ diagram }: Props) {
  const nodes = [
    {
      id: "android",
      y: 14,
      title: diagram.android,
      subtitle: diagram.reverseEngineering,
    },
    {
      id: "traffic",
      y: 106,
      title: diagram.traffic,
      subtitle: diagram.endpoints,
    },
    {
      id: "api",
      y: 198,
      title: diagram.api,
      subtitle: diagram.apiStack,
      detail: diagram.apiTools,
    },
    {
      id: "client",
      y: 290,
      title: diagram.client,
      subtitle: diagram.clientStack,
    },
  ];

  return (
    <figure className="bereal-diagram">
      <svg
        className="bereal-diagram-svg"
        viewBox="0 0 360 368"
        role="img"
        aria-label={diagram.ariaLabel}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="bereal-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 1 1.5 L 9 5 L 1 8.5 z" className="bereal-arrow-fill" />
          </marker>
        </defs>
        {nodes.map((node, index) => (
          <g key={node.id}>
            <rect
              x="18"
              y={node.y}
              width="324"
              height="64"
              rx="3"
              className={`bereal-node${index === nodes.length - 1 ? " bereal-node-client" : ""}`}
            />
            <text x="180" y={node.y + 26} textAnchor="middle" className="bereal-node-title">
              {node.title}
            </text>
            <text x="180" y={node.y + 44} textAnchor="middle" className="bereal-node-subtitle">
              {node.subtitle}
            </text>
            {node.detail ? (
              <text x="180" y={node.y + 58} textAnchor="middle" className="bereal-node-detail">
                {node.detail}
              </text>
            ) : null}
            {index < nodes.length - 1 ? (
              <line
                x1="180"
                y1={node.y + 68}
                x2="180"
                y2={nodes[index + 1].y - 6}
                className="bereal-flow-line"
                markerEnd="url(#bereal-arrow)"
              />
            ) : null}
          </g>
        ))}
      </svg>
    </figure>
  );
}
