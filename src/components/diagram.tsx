import { ArrowRight } from "lucide-react";

export function FlowDiagram({
  nodes,
  label,
  compact = false,
}: {
  nodes: readonly string[];
  label: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flow-diagram ${compact ? "flow-compact" : ""}`}
      role="img"
      aria-label={`${label}: ${nodes.join(" to ")}`}
    >
      {nodes.map((node, index) => (
        <div className="flow-part" key={node}>
          <div className="flow-node">
            <span className="node-index">{String(index + 1).padStart(2, "0")}</span>
            <span>{node}</span>
          </div>
          {index < nodes.length - 1 && (
            <div className="flow-connector" aria-hidden="true">
              <span />
              <ArrowRight />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function PlatformVisual() {
  const nodes = ["Users", "Entra ID", "Azure Platform", "Applications", "Monitoring"];

  return (
    <div className="platform-visual" role="img" aria-label={nodes.join(" to ")}>
      <div className="visual-toolbar">
        <span />
        <span />
        <span />
        <code>azure-platform / live</code>
      </div>
      <div className="visual-body">
        <div className="visual-grid" aria-hidden="true" />
        {nodes.map((node, index) => (
          <div className="visual-row" key={node}>
            <span className="visual-number">{String(index + 1).padStart(2, "0")}</span>
            <div className={`visual-node visual-node-${index}`}>
              <span className="status-dot" />
              <strong>{node}</strong>
              <small>{index === 4 ? "Healthy" : "Connected"}</small>
            </div>
            {index < nodes.length - 1 && <span className="visual-line" aria-hidden="true" />}
          </div>
        ))}
      </div>
      <div className="visual-footer">
        <span><i /> Identity verified</span>
        <span><i /> Platform observable</span>
      </div>
    </div>
  );
}
