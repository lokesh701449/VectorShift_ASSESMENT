// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar-container">
      <span className="toolbar-label">Nodes</span>
      <DraggableNode type="customInput" label="Input" />
      <DraggableNode type="llm" label="LLM" />
      <DraggableNode type="customOutput" label="Output" />
      <DraggableNode type="text" label="Text" />
      <DraggableNode type="api" label="API" />
      <DraggableNode type="database" label="Database" />
      <DraggableNode type="condition" label="Condition" />
      <DraggableNode type="json" label="JSON Parser" />
      <DraggableNode type="prompt" label="Prompt Template" />
    </div>
  );
};
