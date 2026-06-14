// llmNode.js
import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      label="LLM"
      inputs={[{ id: 'system' }, { id: 'prompt' }]}
      outputs={[{ id: 'response' }]}
    >
      <div style={{ padding: '4px 0', color: 'var(--text-muted)', fontSize: '11px', lineHeight: '1.4' }}>
        Executes a large language model query using system instructions and prompt.
      </div>
    </BaseNode>
  );
};
