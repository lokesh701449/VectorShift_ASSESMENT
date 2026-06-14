// baseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, label, inputs = [], outputs = [], children, style = {} }) => {
  const nodeType = id.split('-')[0];
  const typeDisplay = nodeType === 'customInput' 
    ? 'Input' 
    : nodeType === 'customOutput' 
      ? 'Output' 
      : nodeType;

  return (
    <div
      className="node-container"
      style={{
        '--node-accent-color': `var(--color-${nodeType}, var(--text-muted))`,
        width: 200,
        position: 'relative',
        ...style,
      }}
    >
      {/* Target (Left) Handles */}
      {inputs.map((handle, index) => {
        const top = inputs.length > 1 ? `${((index + 1) * 100) / (inputs.length + 1)}%` : '50%';
        return (
          <Handle
            key={handle.id}
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id}`}
            style={{ top, ...handle.style }}
          />
        );
      })}

      {/* Header/Title */}
      <div className="node-header">
        <div className="node-title-section">
          <div className="node-header-icon" />
          <span>{label}</span>
        </div>
        <span className="node-badge">{typeDisplay}</span>
      </div>

      {/* Custom Body Content */}
      <div className="node-body">{children}</div>

      {/* Source (Right) Handles */}
      {outputs.map((handle, index) => {
        const top = outputs.length > 1 ? `${((index + 1) * 100) / (outputs.length + 1)}%` : '50%';
        return (
          <Handle
            key={handle.id}
            type="source"
            position={Position.Right}
            id={`${id}-${handle.id}`}
            style={{ top, ...handle.style }}
          />
        );
      })}
    </div>
  );
};
